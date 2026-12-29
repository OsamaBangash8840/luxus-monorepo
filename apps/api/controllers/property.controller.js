const { Property } = require("../models/Property");
const PropertyView = require('../models/PropertyView');
const Category = require("../models/Category");
const mongoose = require('mongoose');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const ApiError = require('../utils/ApiError');
const { MESSAGES, STATUS_CODES } = require('../config/constants');
const logger = require('../utils/logger');
const escapeRegex = require('../utils/escapeRegex');

module.exports.addProperty = asyncHandler(async (req, res) => {
    if (req.user.role !== 'seller' && req.user.role !== 'admin') {
        throw new ApiError(STATUS_CODES.FORBIDDEN, 'Only sellers or admins can create properties');
    }

    const {
        title,
        description,
        price,
        location,
        address,
        type,
        buildYear,
        size,
        lotSize,
        bedrooms,
        bathrooms,
        amenities,
        images,
        category
    } = req.body;

    const safeCategory = escapeRegex(category);
    const categoryObj = await Category.findOne({ name: new RegExp(`^${safeCategory}$`, 'i') });

    if (!categoryObj) {
        throw new ApiError(STATUS_CODES.BAD_REQUEST, 'Category not found');
    }

    const property = new Property({
        title,
        description,
        price,
        location,
        address,
        type,
        buildYear,
        size,
        lotSize,
        bedrooms: bedrooms !== undefined ? Math.max(0, Number(bedrooms)) : 0,
        bathrooms: bathrooms !== undefined ? Math.max(0, Number(bathrooms)) : 0,
        amenities,
        images,
        category: categoryObj._id,
        seller: req.user.id
    });

    const newProperty = await property.save();

    logger.info('Property created', { propertyId: newProperty._id, userId: req.user.id });
    res.status(STATUS_CODES.CREATED).json(new ApiResponse(STATUS_CODES.CREATED, newProperty, MESSAGES.PROPERTY.CREATE_SUCCESS));
});

module.exports.getUserProperties = asyncHandler(async (req, res) => {
    const properties = await Property.find({ seller: req.user.id })
        .sort({ createdAt: -1 });
    res.json(new ApiResponse(STATUS_CODES.OK, properties, MESSAGES.PROPERTY.FETCH_SUCCESS));
});

module.exports.searchProperty = asyncHandler(async (req, res) => {
    const {
        minPrice,
        maxPrice,
        search,
        category,
        location,
        bedrooms,
        bathrooms,
        page = '1',
        limit = '10'
    } = req.query;

    const query = { status: 'approved' };
    const andConditions = [];

    // Keyword Search across title and description
    if (search) {
        const safeSearch = escapeRegex(search);
        andConditions.push({
            $or: [
                { title: new RegExp(safeSearch, 'i') },
                { description: new RegExp(safeSearch, 'i') }
            ]
        });
    }

    // Location Search across address subfields
    if (location) {
        const safeLocation = escapeRegex(location);
        const locationRegex = new RegExp(safeLocation, 'i');
        andConditions.push({
            $or: [
                { 'address.street': locationRegex },
                { 'address.city': locationRegex },
                { 'address.state': locationRegex },
                { 'address.zipCode': locationRegex },
                { 'address.country': locationRegex }
            ]
        });
    }

    // Intersect $or search & $or location conditions cleanly via $and
    if (andConditions.length > 0) {
        query.$and = andConditions;
    }

    // Price Filtering
    if (minPrice || maxPrice) {
        query.price = {};
        if (minPrice) query.price.$gte = Number(minPrice);
        if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // Bedroom and Bathroom Filtering
    if (bedrooms) {
        query.bedrooms = { $gte: Number(bedrooms) };
    }
    if (bathrooms) {
        query.bathrooms = { $gte: Number(bathrooms) };
    }

    // Category Filtering (ID or Slug/Name)
    if (category) {
        if (mongoose.Types.ObjectId.isValid(category)) {
            const categoryDoc = await Category.findById(category);
            if (categoryDoc) query.category = categoryDoc._id;
        } else {
            const safeCategory = escapeRegex(category);
            if (safeCategory) {
                const categoryDoc = await Category.findOne({
                    name: new RegExp(`^${safeCategory}$`, 'i')
                });
                if (categoryDoc) {
                    query.category = categoryDoc._id;
                }
            }
        }
    }

    const pageNumber = Math.max(1, parseInt(page) || 1);
    const limitNumber = Math.max(1, parseInt(limit) || 10);
    const skip = (pageNumber - 1) * limitNumber;

    const properties = await Property.find(mongoose.trusted(query))
        .populate('category')
        .populate('seller', 'name email')
        .skip(skip)
        .limit(limitNumber)
        .sort({ createdAt: -1 });

    const total = await Property.countDocuments(mongoose.trusted(query));

    res.status(STATUS_CODES.OK).json(
        new ApiResponse(STATUS_CODES.OK, {
            properties,
            pagination: {
                total,
                page: pageNumber,
                pages: Math.ceil(total / limitNumber)
            }
        }, MESSAGES.PROPERTY.FETCH_SUCCESS)
    );
});

module.exports.getProperties = asyncHandler(async (req, res) => {
    const { page, limit } = req.query;

    // If pagination query parameters are provided, return paginated envelope
    if (page || limit) {
        const pageNumber = Math.max(1, parseInt(page) || 1);
        const limitNumber = Math.max(1, parseInt(limit) || 20);
        const skip = (pageNumber - 1) * limitNumber;

        const [properties, total] = await Promise.all([
            Property.find({ status: 'approved' })
                .populate('category')
                .populate('seller', 'name email username')
                .skip(skip)
                .limit(limitNumber)
                .sort({ createdAt: -1 }),
            Property.countDocuments({ status: 'approved' })
        ]);

        return res.status(STATUS_CODES.OK).json(
            new ApiResponse(STATUS_CODES.OK, {
                properties,
                pagination: {
                    total,
                    page: pageNumber,
                    pages: Math.ceil(total / limitNumber),
                    limit: limitNumber
                }
            }, MESSAGES.PROPERTY.FETCH_SUCCESS)
        );
    }

    // Default: Cap safe limit to prevent unbounded RAM exhaustion while preserving array return contract
    const allProperties = await Property.find({ status: 'approved' })
        .populate('category')
        .populate('seller', 'name email username')
        .limit(100)
        .sort({ createdAt: -1 });

    res.status(STATUS_CODES.OK).json(new ApiResponse(STATUS_CODES.OK, allProperties, MESSAGES.PROPERTY.FETCH_SUCCESS));
});

module.exports.singleProperty = asyncHandler(async (req, res) => {
    const propertyId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(propertyId)) {
        throw new ApiError(STATUS_CODES.BAD_REQUEST, MESSAGES.VALIDATION.INVALID_ID);
    }

    const property = await Property.findById(propertyId)
        .populate("seller", "username email phone");

    if (!property) {
        throw new ApiError(STATUS_CODES.NOT_FOUND, MESSAGES.PROPERTY.NOT_FOUND);
    }

    if (property.status === 'approved') {
        const ipAddress = req.ip || req.connection.remoteAddress;
        try {
            await PropertyView.create({ propertyId: property._id, ipAddress });
            // Atomic increment avoids race conditions and document version collisions
            await Property.findByIdAndUpdate(property._id, { $inc: { views: 1 } });
            property.views += 1;
        } catch (err) {
            // Duplicate key error (E11000) means the IP already viewed it in the last hour
        }
    }

    res.status(STATUS_CODES.OK).json(new ApiResponse(STATUS_CODES.OK, property, MESSAGES.PROPERTY.FETCH_SUCCESS));
});

module.exports.relatedProperties = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(STATUS_CODES.BAD_REQUEST, MESSAGES.VALIDATION.INVALID_ID);
    }

    const property = await Property.findById(id).populate('category');
    if (!property || !property.category) {
        return res.json(new ApiResponse(STATUS_CODES.OK, [], MESSAGES.PROPERTY.FETCH_SUCCESS));
    }

    const relatedProperties = await Property.find({
        category: property.category._id,
        status: 'approved',
        _id: { $ne: property._id }
    }).limit(3);

    res.json(new ApiResponse(STATUS_CODES.OK, relatedProperties, MESSAGES.PROPERTY.FETCH_SUCCESS));
});

module.exports.updateProperty = asyncHandler(async (req, res) => {
    const propertyId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(propertyId)) {
        throw new ApiError(STATUS_CODES.BAD_REQUEST, MESSAGES.VALIDATION.INVALID_ID);
    }

    let property = await Property.findById(propertyId);
    if (!property) {
        throw new ApiError(STATUS_CODES.NOT_FOUND, MESSAGES.PROPERTY.NOT_FOUND);
    }

    if (!property.seller.equals(req.user.id) && req.user.role !== 'admin') {
        throw new ApiError(STATUS_CODES.FORBIDDEN, 'Not authorized to update this property');
    }

    const allowedFields = [
        'title',
        'description',
        'price',
        'location',
        'address',
        'type',
        'buildYear',
        'size',
        'lotSize',
        'bedrooms',
        'bathrooms',
        'amenities',
        'images',
        'category'
    ];

    const updateData = {};
    for (const field of allowedFields) {
        if (req.body[field] !== undefined) {
            if (field === 'bedrooms' || field === 'bathrooms') {
                updateData[field] = Math.max(0, Number(req.body[field]) || 0);
            } else {
                updateData[field] = req.body[field];
            }
        }
    }

    if (property.status === 'approved' && req.user.role === 'seller') {
        updateData.status = 'pending';
    }

    const updatedProperty = await Property.findByIdAndUpdate(propertyId, updateData, { new: true });

    logger.info('Property updated', { propertyId, userId: req.user?.id });
    res.status(STATUS_CODES.OK).json(new ApiResponse(STATUS_CODES.OK, updatedProperty, MESSAGES.PROPERTY.UPDATE_SUCCESS));
});

module.exports.deleteProperty = asyncHandler(async (req, res) => {
    const propertyId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(propertyId)) {
        throw new ApiError(STATUS_CODES.BAD_REQUEST, MESSAGES.VALIDATION.INVALID_ID);
    }

    const property = await Property.findById(propertyId);
    if (!property) {
        throw new ApiError(STATUS_CODES.NOT_FOUND, MESSAGES.PROPERTY.NOT_FOUND);
    }

    if (!property.seller.equals(req.user.id) && req.user.role !== 'admin') {
        throw new ApiError(STATUS_CODES.FORBIDDEN, 'Not authorized to delete this property');
    }

    await Property.findByIdAndDelete(propertyId);

    logger.info('Property deleted', { propertyId, userId: req.user?.id });
    res.status(STATUS_CODES.OK).json(new ApiResponse(STATUS_CODES.OK, null, MESSAGES.PROPERTY.DELETE_SUCCESS));
});

module.exports.getPropertiesByCategory = asyncHandler(async (req, res) => {
    const { category } = req.params;

    if (!category) {
        throw new ApiError(STATUS_CODES.BAD_REQUEST, 'Category parameter is required');
    }

    let categoryQuery;
    if (mongoose.Types.ObjectId.isValid(category)) {
        const categoryExists = await Category.findById(category);
        if (!categoryExists) {
            throw new ApiError(STATUS_CODES.NOT_FOUND, 'Category not found');
        }
        categoryQuery = category;
    } else {
        const safeCategory = escapeRegex(category);
        const categoryObj = await Category.findOne({ name: new RegExp(`^${safeCategory}$`, 'i') });
        if (!categoryObj) {
            throw new ApiError(STATUS_CODES.NOT_FOUND, 'Category not found');
        }
        categoryQuery = categoryObj._id;
    }

    const properties = await Property.find({ category: categoryQuery, status: 'approved' })
        .sort({ createdAt: -1 })
        .populate('category')
        .populate('seller', 'name email');

    res.json(new ApiResponse(STATUS_CODES.OK, properties, MESSAGES.PROPERTY.FETCH_SUCCESS));
});
