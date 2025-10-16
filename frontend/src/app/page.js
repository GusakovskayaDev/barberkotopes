// src/app/page.js
import { client } from '@/lib/sanity';
import ServicesTable from '@/components/ServicesTable';
import Header from '@/components/layout/Header';
import grid from '@/styles/Grid.module.css';

export default async function Page() {
  const services = await client.fetch(`
    *[_type == "service"]{
      _id,
      title,
      price,
      "breedName": breed->name,
      "animalTypeName": breed->animalType->name
    }
  `);

  return (
    <>
      <Header />
      {/* Контейнер с отступом под фиксированный хедер */}
      <div className={grid.container} style={{ paddingTop: '100px', paddingBottom: '40px' }}>
        <div className={grid.row}>
          {/* Таблица занимает 12 колонок на мобильных, 10 на десктопе (с отступами по бокам) */}
          <div className={`${grid['col-12']} ${grid['col-md-10']} ${grid['col-lg-8']}`}>
            <ServicesTable initialServices={services} />
          </div>
        </div>
      </div>
    </>
  );
}