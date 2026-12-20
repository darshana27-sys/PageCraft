const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

const {
    createPortfolio,
    getPortfolioById,
    getPortfoliosByUserId,
    updatePortfolio,
    deletePortfolio,
    deleteAllPortfolios,
    duplicatePortfolio,
    addImageBlock
} = require("../models/Portfolio");

const router = express.Router();

router.use(authMiddleware);

// Create portfolio
router.post("/", async (req, res) => {
    try {

        console.log("AUTH USER:", req.user);
        const portfolioData = {
    ...req.body,
    userId: req.user.userId
};


        const result = await createPortfolio(portfolioData);

        res.status(201).json({
            message: "Portfolio created successfully",
            portfolioId: result.insertedId
        });

    } catch (error) {
        console.error("Error creating portfolio:", error.message);

        res.status(500).json({
            message: "Failed to create portfolio"
        });
    }
});

// Get all portfolios for logged-in user
router.get("/user", async (req, res) => {
    try {
        const userId = req.user.userId;

        const portfolios = await getPortfoliosByUserId(userId);

        res.json(portfolios);

    } catch (error) {
        console.error("Error getting user portfolios:", error.message);

        res.status(500).json({
            message: "Failed to get user portfolios"
        });
    }
});

router.delete("/user/all", async (req, res) => {
    try {
        const result = await deleteAllPortfolios(req.user.userId);

        res.json({
            message: "All portfolios deleted successfully",
            deletedCount: result.deletedCount
        });
    } catch (error) {
        console.error("Delete all portfolios error:", error);
        res.status(500).json({
            message: "Failed to delete portfolios"
        });
    }
});


// Get portfolio by ID
router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const portfolio = await getPortfolioById(id);

        if (!portfolio) {
            return res.status(404).json({
                message: "Portfolio not found"
            });
        }

        res.json(portfolio);

    } catch (error) {
        console.error("Error getting portfolio:", error.message);

        res.status(500).json({
            message: "Failed to get portfolio"
        });
    }
});



// Update portfolio 
router.put ("/:id", async (req,res)=>{
    try {
        const {id} = req.params;
        const updatedData = req.body;

        const result = await updatePortfolio (id, req.user.userId, updatedData);
        if (result.matchedCount === 0) {
            return res.status(404).json ({
                message: "Portfolio not found"
            });
        }
        res.json({
            message: "Portfolio updated successfully"
        });
    }
    catch (error) {
        console.error ("Error updating portfolio:", error.message);

        res.status(500).json({
            message:"Failed to update portfolio"
        });
    }
})

// Add image block to portfolio
router.post("/:id/images", async (req, res) => {
    try {
        const { id } = req.params;
        const { imageUrl } = req.body;

        if (!imageUrl) {
            return res.status(400).json({
                message: "Image URL is required"
            });
        }

        const result = await addImageBlock(id, imageUrl);

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: "Portfolio not found"
            });
        }

        res.status(201).json({
            message: "Image added to portfolio successfully"
        });

    } catch (error) {
        console.error("Error adding image to portfolio:", error.message);

        res.status(500).json({
            message: "Failed to add image to portfolio"
        });
    }
});

// Delete portfolio
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const result = await deletePortfolio(id, req.user.userId);

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: "Portfolio not found"
            });
        }

        res.json({
            message: "Portfolio deleted successfully"
        });

    } catch (error) {
        console.error("Error deleting portfolio:", error.message);

        res.status(500).json({
            message: "Failed to delete portfolio"
        });
    }
});

// Duplicate portfolio
router.post("/:id/duplicate", async (req, res) => {
    try {
        const { id } = req.params;

        const result = await duplicatePortfolio(id, req.user.userId);

        if (!result) {
            return res.status(404).json({
                message: "Portfolio not found"
            });
        }

        res.status(201).json({
            message: "Portfolio duplicated successfully",
            portfolioId: result.insertedId
        });

    } catch (error) {
        console.error("Error duplicating portfolio:", error.stack);

        res.status(500).json({
            message: "Failed to duplicate portfolio"
        });
    }
});

// Publish portfolio
router.post("/:id/publish", async (req, res) => {
    try {
        const { id } = req.params;

        const slug = `portfolio-${id}`;

        const result = await updatePortfolio(id, req.user.userId, {
            published: true,
            slug: slug
        });

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: "Portfolio not found"
            });
        }

        res.json({
            message: "Portfolio published successfully",
            publicUrl: `/portfolio/${slug}`
        });

    } catch (error) {
        console.error("Error publishing portfolio:", error.message);

        res.status(500).json({
            message: "Failed to publish portfolio"
        });
    }
})

// Unpublish portfolio
router.post("/:id/unpublish", async (req, res) => {
    try {
        const { id } = req.params;

        const result = await updatePortfolio(id,req.user.userId,  {
            published: false,
            slug: null
        });

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: "Portfolio not found"
            });
        }

        res.json({
            message: "Portfolio unpublished successfully"
        });

    } catch (error) {
        console.error("Error unpublishing portfolio:", error.message);

        res.status(500).json({
            message: "Failed to unpublish portfolio"
        });
    }
});

module.exports = router;