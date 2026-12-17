const express = require("express");
const { getPortfolioBySlug,
        incrementVisitCount
 } = require("../models/Portfolio");

const router = express.Router();

// Get a published portfolio publicly
router.get("/portfolios/:slug", async (req, res) => {
    try {
        const { slug } = req.params;

        const portfolio = await getPortfolioBySlug(slug);

        if (!portfolio) {
            return res.status(404).json({
                message: "Published portfolio not found"
            });
        }
        await incrementVisitCount(portfolio._id);
        portfolio.visitCount = (portfolio.visitCount || 0) + 1;

        res.json(portfolio);

    } catch (error) {
        console.error("Error getting public portfolio:", error.message);

        res.status(500).json({
            message: "Failed to get public portfolio"
        });
    }
});

module.exports = router;