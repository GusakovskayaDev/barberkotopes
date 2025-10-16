// Тип животного: кошка / собака
const animalType = {
  name: 'animalType',
  title: 'Тип животного',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Название (например, "Собака")',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
  ],
};

// Порода
const breed = {
  name: 'breed',
  title: 'Порода',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Название породы',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'animalType',
      title: 'Тип животного',
      type: 'reference',
      to: [{ type: 'animalType' }],
      validation: (Rule) => Rule.required(),
    },
  ],
};

// Услуга
const service = {
  name: 'service',
  title: 'Услуга',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Название услуги',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'breed',
      title: 'Порода',
      type: 'reference',
      to: [{ type: 'breed' }],
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'price',
      title: 'Цена (₽)',
      type: 'number',
      validation: (Rule) => Rule.min(0),
    },
    {
      name: 'description',
      title: 'Описание',
      type: 'text',
    },
  ],
};

export const schemaTypes = [animalType, breed, service];