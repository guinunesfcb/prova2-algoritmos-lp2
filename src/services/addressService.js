import { addressRepository } from '../repositories/addressRepository.js';

export const addressService = {
  async createAddress(data) {
    if (!data.rua || !data.cidade) {
      throw new Error('Dados incompletos para criação do endereço.');
    }
    return await addressRepository.create(data);
  },

  async getAllAddresses() {
    return await addressRepository.findAll();
  },

  async getAddressById(id) {
    const address = await addressRepository.findById(id);
    if (!address) {
      throw new Error('Endereço não encontrado.');
    }
    return address;
  },

  async updateAddress(id, data) {
    await this.getAddressById(id);
    const updated = await addressRepository.update(id, data);
    if (!updated) {
      throw new Error('Falha ao atualizar endereço.');
    }
    return { id, ...data };
  },

  async deleteAddress(id) {
    await this.getAddressById(id);
    return await addressRepository.delete(id);
  }
};