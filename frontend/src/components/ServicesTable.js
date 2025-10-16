// src/components/ServicesTable.js
'use client';

import { useState, useMemo } from 'react';
import {
  filterServicesByBreedSearch,
  filterServicesByAnimalType,
  ANIMAL_TYPES
} from '@/lib/filters';
import BookingPopup from '@/components/ui/BookingPopup';
import styles from './ServicesTable.module.css';

function AnimalTypeSection({ services, animalType, searchTerm, onSearchChange }) {
  const [selectedService, setSelectedService] = useState(null);

  const filteredAndSorted = useMemo(() => {
    const byBreed = filterServicesByBreedSearch(services, searchTerm);
    return [...byBreed].sort((a, b) =>
      (a.breedName || '').localeCompare(b.breedName || '', 'ru')
    );
  }, [services, searchTerm]);

  const handleRowClick = (service) => {
    setSelectedService(service);
  };

  const closePopup = () => {
    setSelectedService(null);
  };

  return (
    <div className={styles.servicesContainer}>
      <div style={{ marginBottom: '16px' }}>
        <label className={styles.searchLabel} htmlFor={`search-${animalType}`}>
          Поиск по породе ({animalType}):
        </label>
        <div style={{ display: 'flex', gap: '8px' }}>
          <input
            id={`search-${animalType}`}
            type="text"
            placeholder={`Например: Лабрадор...`}
            value={searchTerm}
            onChange={(e) => onSearchChange(animalType, e.target.value)}
            className={styles.searchInput}
          />
          {searchTerm && (
            <button
              onClick={() => onSearchChange(animalType, '')}
              className={styles.clearButton}
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {filteredAndSorted.length === 0 ? (
        <p className={styles.noServices}>Нет услуг для {animalType.toLowerCase()}.</p>
      ) : (
        <div className={styles.servicesList}>
          {filteredAndSorted.map((service) => (
            <div
              key={service._id}
              className={styles.serviceRow}
              onClick={() => handleRowClick(service)}
            >
              <div className={styles.breedCell}>{service.breedName || '—'}</div>
              <div className={styles.titleCell}>{service.title || '—'}</div>
              <div className={styles.priceCell}>
                {service.price ? `${service.price} ₽` : '—'}
              </div>
            </div>
          ))}
        </div>
      )}

      <BookingPopup
        service={selectedService}
        isOpen={!!selectedService}
        onClose={closePopup}
      />
    </div>
  );
}

export default function ServicesTable({ initialServices }) {
  const [activeTab, setActiveTab] = useState(ANIMAL_TYPES.DOG);
  const [searchTerms, setSearchTerms] = useState({
    [ANIMAL_TYPES.DOG]: '',
    [ANIMAL_TYPES.CAT]: ''
  });

  const dogServices = useMemo(
    () => filterServicesByAnimalType(initialServices, ANIMAL_TYPES.DOG),
    [initialServices]
  );
  const catServices = useMemo(
    () => filterServicesByAnimalType(initialServices, ANIMAL_TYPES.CAT),
    [initialServices]
  );

  const handleSearchChange = (animalType, value) => {
    setSearchTerms(prev => ({ ...prev, [animalType]: value }));
  };

  return (
    <div className={styles.servicesBlock}>
      <h1 className={styles.title}>Услуги</h1>

      <div className={styles.tabs}>
        <button
          className={`${styles.tabButton} ${activeTab === ANIMAL_TYPES.DOG ? styles.active : ''}`}
          onClick={() => setActiveTab(ANIMAL_TYPES.DOG)}
        >
          Собаки
        </button>
        <button
          className={`${styles.tabButton} ${activeTab === ANIMAL_TYPES.CAT ? styles.active : ''}`}
          onClick={() => setActiveTab(ANIMAL_TYPES.CAT)}
        >
          Кошки
        </button>
      </div>

      {activeTab === ANIMAL_TYPES.DOG && (
        <AnimalTypeSection
          services={dogServices}
          animalType={ANIMAL_TYPES.DOG}
          searchTerm={searchTerms[ANIMAL_TYPES.DOG]}
          onSearchChange={handleSearchChange}
        />
      )}

      {activeTab === ANIMAL_TYPES.CAT && (
        <AnimalTypeSection
          services={catServices}
          animalType={ANIMAL_TYPES.CAT}
          searchTerm={searchTerms[ANIMAL_TYPES.CAT]}
          onSearchChange={handleSearchChange}
        />
      )}
    </div>
  );
}