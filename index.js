const { Command } = require('commander');
const contacts = require('./src/contacts');

const program = new Command();

program
  .name('contacts-cli')
  .description('CLI application for managing contacts')
  .version('1.0.0');

program
  .option('-a, --action <type>', 'choose action')
  .option('-i, --id <id>', 'contact id')
  .option('-n, --name <name>', 'contact name')
  .option('-e, --email <email>', 'contact email')
  .option('-p, --phone <phone>', 'contact phone');

program.parse();

const options = program.opts();

async function invokeAction({ action, id, name, email, phone }) {
  try {
    switch (action) {
      case 'list':
        const contactsList = await contacts.listContacts();
        console.table(contactsList);
        break;

      case 'get':
        if (!id) {
          console.error('Error: id is required for get action');
          process.exit(1);
        }
        const contact = await contacts.getContactById(id);
        console.log(contact);
        break;

      case 'add':
        if (!name || !email || !phone) {
          console.error('Error: name, email, and phone are required for add action');
          process.exit(1);
        }
        const newContact = await contacts.addContact(name, email, phone);
        console.log(newContact);
        break;

      case 'remove':
        if (!id) {
          console.error('Error: id is required for remove action');
          process.exit(1);
        }
        const removedContact = await contacts.removeContact(id);
        console.log(removedContact);
        break;

      default:
        console.error('Unknown action type!');
        program.help();
    }
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

invokeAction(options);