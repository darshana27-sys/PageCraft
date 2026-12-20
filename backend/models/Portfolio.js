const { client } = require("../config/db");
const {ObjectId} = require("mongodb");
const db = client.db("pagecraft");
const portfolios = db.collection("portfolios");

async function createPortfolio(portfolioData) {

    const portfolio = {
        ...portfolioData,
        published: false,
        slug: null,
        visitCount:0
    };
    const result = await portfolios.insertOne(portfolio);
    return result;
}



async function getPortfolioById(id) {
    return await portfolios.findOne({
        _id: new ObjectId(id)
    });
}

async function getPortfoliosByUserId(userId) {
    return await portfolios.find({
        userId: userId
    }).toArray();
}

async function getPortfolioBySlug(slug){
    return await portfolios.findOne({
        slug: slug,
        published: true
    });
}

async function incrementVisitCount(id, timestamp = new Date().toISOString()) {
    return await portfolios.updateOne(
        {_id: new ObjectId(id)},
        {
        $inc: {visitCount:1},
         $push: {viewHistory: timestamp}
    
}
    );
    
}


async function updatePortfolio(id, userId, updatedData) {
    return await portfolios.updateOne(
        {
            _id: new ObjectId(id),
            userId: userId
        },
        {
            $set: updatedData
        }
    );
}


async function deletePortfolio(id, userId) {
    return await portfolios.deleteOne({
        _id: new ObjectId(id),
        userId: userId
    });
}

async function deleteAllPortfolios(userId) {
    return await portfolios.deleteMany({
        userId: userId
    });
}

async function addImageBlock(id, imageUrl) {
    return await portfolios.updateOne(
        { _id: new ObjectId(id) },
        {
            $push: {
                blocks: {
                    type: "image",
                    imageUrl: imageUrl
                }
            }
        }
    );
}

async function duplicatePortfolio(id,userId) {
    const original = await portfolios.findOne({
        _id: new ObjectId(id),
        userId: userId
    });

    if (!original) {
        return null;
    }

    const duplicate = {
        ...original,
        _id: undefined,
        title: `${original.title} Copy`,
        published: false,
        slug: null
    };

    delete duplicate._id;

    return await portfolios.insertOne(duplicate);
}

module.exports = {
    createPortfolio,
    getPortfolioById,
    getPortfoliosByUserId,
    getPortfolioBySlug,
    incrementVisitCount,
    updatePortfolio,
    deletePortfolio,
    deleteAllPortfolios,
    duplicatePortfolio,
    addImageBlock
};