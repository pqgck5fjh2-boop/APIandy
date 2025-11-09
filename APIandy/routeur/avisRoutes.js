const express = require('express');
const router = express.Router();

const ModelAvis = require('../models/avisModel');

router.post('/add', async (req, res) => {
    try {
        await ModelAvis.create(req.body);
        res.status(201).json('Avis ajouté !');
    } catch (error) {
        res.status(500).json(error.message);
    }
});

router.get('/all', async (req, res) => {
    try {
        const avis = await ModelAvis.find().populate('user').populate('article');
        res.status(200).json(avis);
    } catch (error) {
        res.status(500).json(error.message);
    }
});

router.get('/article/:articleId', async (req, res) => {
    try {
        const avis = await ModelAvis.find({ article: req.params.articleId }).populate('user').populate('article');
        res.status(200).json(avis);
    } catch (error) {
        res.status(500).json(error.message);
    }
});

router.delete('/delete/:id', async (req, res) => {
    try {
        const avis = await ModelAvis.findByIdAndDelete(req.params.id);
        if (!avis) return res.status(404).json('Avis non trouvé !');
        res.status(200).json('Avis supprimé !');
    } catch (error) {
        res.status(500).json(error.message);
    }
});

router.put('/update/:id', async (req, res) => {
    try {
        const avis = await ModelAvis.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!avis) return res.status(404).json('Avis non trouvé !');
        res.status(200).json('Avis mis à jour !');
    } catch (error) {
        res.status(500).json(error.message);
    }
});

module.exports = router;
