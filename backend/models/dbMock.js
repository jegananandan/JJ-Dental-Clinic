const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../data');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

class MockModel {
  constructor(modelName, defaultData = []) {
    this.modelName = modelName.toLowerCase();
    this.filePath = path.join(DATA_DIR, `${this.modelName}.json`);
    
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify(defaultData, null, 2));
    }
  }

  _read() {
    try {
      if (!fs.existsSync(this.filePath)) {
        return [];
      }
      const data = fs.readFileSync(this.filePath, 'utf8');
      return JSON.parse(data || '[]');
    } catch (error) {
      console.error(`Error reading mock db file ${this.filePath}:`, error);
      return [];
    }
  }

  _write(data) {
    try {
      fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
    } catch (error) {
      console.error(`Error writing mock db file ${this.filePath}:`, error);
    }
  }

  async find(query = {}) {
    let items = this._read();
    
    // Apply basic filtering
    return items.filter(item => {
      for (const key in query) {
        // Special handle for regex or basic equality
        if (query[key] instanceof RegExp) {
          if (!query[key].test(item[key])) return false;
        } else if (typeof query[key] === 'object' && query[key] !== null) {
          // Basic handle for operator like $regex
          if (query[key].$regex) {
            const regex = new RegExp(query[key].$regex, query[key].$options || '');
            if (!regex.test(item[key])) return false;
          }
        } else if (item[key] !== query[key]) {
          return false;
        }
      }
      return true;
    });
  }

  async findOne(query = {}) {
    const items = await this.find(query);
    return items[0] || null;
  }

  async findById(id) {
    const items = this._read();
    return items.find(item => item._id === id || item.id === id) || null;
  }

  async create(data) {
    const items = this._read();
    const newDoc = {
      _id: Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...data
    };
    items.push(newDoc);
    this._write(items);
    return newDoc;
  }

  async findByIdAndUpdate(id, update, options = {}) {
    const items = this._read();
    const index = items.findIndex(item => item._id === id || item.id === id);
    if (index === -1) return null;

    // Apply update operations
    const original = items[index];
    let updated;
    
    if (update.$set) {
      updated = { ...original, ...update.$set, updatedAt: new Date().toISOString() };
    } else {
      // Basic replacement or merging
      updated = { ...original, ...update, updatedAt: new Date().toISOString() };
    }

    items[index] = updated;
    this._write(items);
    
    return options.new === false ? original : updated;
  }

  async findByIdAndDelete(id) {
    const items = this._read();
    const index = items.findIndex(item => item._id === id || item.id === id);
    if (index === -1) return null;

    const [deleted] = items.splice(index, 1);
    this._write(items);
    return deleted;
  }

  async countDocuments(query = {}) {
    const items = await this.find(query);
    return items.length;
  }
}

// Global Registry for Mock Models
const mockModels = {};

function getMockModel(name, defaultData = []) {
  if (!mockModels[name]) {
    mockModels[name] = new MockModel(name, defaultData);
  }
  return mockModels[name];
}

module.exports = { getMockModel };
