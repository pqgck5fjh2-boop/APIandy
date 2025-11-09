const express = require('express');
const router = express.Router();

const ModelUser = require('../models/userModel');

router.post('/add', async (req, res) => {
    try {
        await ModelUser.create(req.body);
        res.status(201).json('Utilisateur ajouté !');
    } catch (error) {
        res.status(500).json(error.message);
    }   
});

router.get('/all', async (req, res) => {
    try {
        const users = await ModelUser.find();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json(error.message);
    }   
});

router.get('/get/:id', async (req, res) => {
    try {
        const user = await ModelUser.findById(req.params.id);
        if (!user) return res.status(404).json('Utilisateur non trouvé !');
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json(error.message);
    }   
});

router.delete('/delete/:id', async (req, res) => {
    try {
        const user = await ModelUser.findByIdAndDelete(req.params.id);
        if(!user) return res.status(404).json('Utilisateur non trouvé !');
        res.status(200).json('Utilisateur supprimé !');
    } catch (error) {
        res.status(500).json(error.message);
    }   
});

router.put('/update/:id', async (req, res) => {
    try {
        const user = await ModelUser.findByIdAndUpdate(req.params.id, req.body, {new: true});
        if(!user) return res.status(404).json('Utilisateur non trouvé !');
        res.status(200).json('Utilisateur mis à jour !');
    } catch (error) {
        res.status(500).json(error.message);
    }   
});

module.exports = router;
