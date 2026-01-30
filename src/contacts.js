 const contactsPath = './contacts.json';

 const fs = require('fs/promises');


async function listContacts() {
    return readFile();
  }
  
  async function getContactById(contactId) {
    const contacts = await readFile();
    return contacts.find(contact => contact.id === Number(contactId)) || null;
  }
  
  async function removeContact(contactId) {
    const contacts = await readFile();
    const index = contacts.findIndex(contact => contact.id === Number(contactId));
    if (index === -1) {
        return null;
    }
    const [removedContact] = contacts.splice(index, 1);
    await writeFile(contacts);
    return removedContact;
  }
  
  async function addContact(name, email, phone) {
    const contacts = await readFile();
    const newContact = {
        id: contacts.length + 1,
        name,
        email,
        phone,
    };
    contacts.push(newContact);
    await writeFile(contacts);
    return newContact;
  }
  
async function readFile() {
    try {
        const data = await fs.readFile(contactsPath, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading file:', error.message);
        return [];
    }
}

async function writeFile(data) {
    await fs.writeFile(contactsPath, JSON.stringify(data, null, 2));
}

module.exports = {
    listContacts,
    getContactById,
    removeContact,
    addContact,
};