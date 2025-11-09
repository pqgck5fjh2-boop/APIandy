const express = require('express');
const router = express.Router();

const ModelArticle = require('../models/articleModel');

router.post('/add', async (req, res) => {
    try {
        await ModelArticle.create(req.body);
        res.status(201).json('Article ajouté !');
    } catch (error) {
        res.status(500).json(error.message);
    }
});

router.get('/all', async (req, res) => {
    try {
        const articles = await ModelArticle.find().populate('user').populate('avis');
        res.status(200).json(articles);
    } catch (error) {
        res.status(500).json(error.message);
    }
});

router.get('/get/:id', async (req, res) => {
    try {
        const article = await ModelArticle.findById(req.params.id).populate('user').populate('avis');
        if (!article) return res.status(404).json('Article non trouvé !');
        res.status(200).json(article);
    } catch (error) {
        res.status(500).json(error.message);
    }
});

router.delete('/delete/:id', async (req, res) => {
    try {
        const article = await ModelArticle.findByIdAndDelete(req.params.id);
        if (!article) return res.status(404).json('Article non trouvé !');
        res.status(200).json('Article supprimé !');
    } catch (error) {
        res.status(500).json(error.message);
    }
});

router.put('/update/:id', async (req, res) => {
    try {
        const article = await ModelArticle.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!article) return res.status(404).json('Article non trouvé !');
        res.status(200).json('Article mis à jour !');
    } catch (error) {
        res.status(500).json(error.message);
    }
});

module.exports = router;
