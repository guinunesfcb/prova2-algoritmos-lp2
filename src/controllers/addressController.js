import { addressService } from '../services/addressService.js';

export const addressController = {
  async create(req, res) {
    try {
      const newAddress = await addressService.createAddress(req.body);
      res.status(201).json(newAddress);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  async getAll(req, res) {
    try {
      const addresses = await addressService.getAllAddresses();
      res.status(200).json(addresses);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async getOne(req, res) {
    try {
      const address = await addressService.getAddressById(req.params.id);
      res.status(200).json(address);
    } catch (error) {
      // Diferencia erro de "não encontrado" de erros genéricos
      if (error.message === 'Endereço não encontrado.') {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  },

  async update(req, res) {
    try {
      const updatedAddress = await addressService.updateAddress(req.params.id, req.body);
      res.status(200).json(updatedAddress);
    } catch (error) {
      if (error.message === 'Endereço não encontrado.') {
        return res.status(404).json({ error: error.message });
      }
      res.status(400).json({ error: error.message });
    }
  },

  async delete(req, res) {
    try {
      await addressService.deleteAddress(req.params.id);
      res.status(204).send(); // 204 No Content
    } catch (error) {
      if (error.message === 'Endereço não encontrado.') {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: error.message });
    }
  }
};