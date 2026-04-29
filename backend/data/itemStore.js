const items = [];

const generateId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

export const getItems = async () => {
  return [...items].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

export const getItemById = async (id) => {
  return items.find((item) => item._id === id) || null;
};

export const createItem = async (itemData) => {
  const newItem = {
    _id: generateId(),
    name: itemData.name,
    category: itemData.category,
    price: itemData.price,
    discountPercentage: itemData.discountPercentage,
    description: itemData.description,
    imageUrl: itemData.imageUrl || "",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  items.push(newItem);
  return newItem;
};

export const updateItem = async (id, itemData) => {
  const index = items.findIndex((item) => item._id === id);
  if (index === -1) return null;

  items[index] = {
    ...items[index],
    ...itemData,
    updatedAt: new Date().toISOString(),
  };

  return items[index];
};

export const deleteItem = async (id) => {
  const index = items.findIndex((item) => item._id === id);
  if (index === -1) return null;
  return items.splice(index, 1)[0];
};
