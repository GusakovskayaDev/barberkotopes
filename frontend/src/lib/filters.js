// src/lib/filters.js

/**
 * Фильтрует услуги по подстроке в названии породы
 * @param {Array} services
 * @param {string} searchTerm — строка поиска (например, "Л")
 * @returns {Array}
 */
export function filterServicesByBreedSearch(services, searchTerm) {
  if (!searchTerm) {
    return services;
  }
  const term = searchTerm.toLowerCase().trim();
  return services.filter(service =>
    service.breedName && service.breedName.toLowerCase().includes(term)
  );
}

/**
 * Фильтрует услуги по типу животного
 * @param {Array} services
 * @param {string} animalType — например, "Собака" или "Кошка"
 * @returns {Array}
 */
export function filterServicesByAnimalType(services, animalType) {
  return services.filter(service => service.animalTypeName === animalType);
}

// Экспортируем типы для удобства
export const ANIMAL_TYPES = {
  DOG: 'Собака',
  CAT: 'Кошка'
};