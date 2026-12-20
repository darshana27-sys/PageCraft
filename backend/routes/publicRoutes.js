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
        const viewTimestamp = new Date().toISOString();
        await incrementVisitCount(portfolio._id, viewTimestamp);
        portfolio.visitCount = (portfolio.visitCount || 0) + 1;

        portfolio.viewHistory = [
        ...(Array.isArray(portfolio.viewHistory) ? portfolio.viewHistory : []),
        viewTimestamp
        ];

        res.json(portfolio);

    } catch (error) {
        console.error("Error getting public portfolio:", error.message);

        res.status(500).json({
            message: "Failed to get public portfolio"
        });
    }
});

module.exports = router;