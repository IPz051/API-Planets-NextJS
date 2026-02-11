'use client'

import { useEffect, useState } from 'react';
import { PlanetForm } from '../PlanetsForm';
import PlanetItem, { Planet } from '../PlanetsItem';
import styles from './styles.module.css';

export function PlanetsManager() {
  const [planets, setPlanets] = useState<Planet[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  useEffect(() => {
	  const fetchPlanets = async () => {
		  const response = await fetch('/api/planets');
		  const data = await response.json();
		  setPlanets(data);
	  }
	  fetchPlanets();
  }, [])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);

    const formElement = event.currentTarget;
    const formData = new FormData(formElement);

    const name = formData.get('name')?.toString();
    const description = formData.get('description')?.toString();
    const imageURL = formData.get('imageURL')?.toString();

    // Validação básica de URL no front-end
    if (imageURL && !imageURL.startsWith('http') && !imageURL.startsWith('/')) {
      alert("Por favor, insira uma URL válida (começando com http://, https:// ou /)");
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch(`/api/planets`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ name, description, imageURL }),
      });

      if (res.ok) {
        const addedPlanet = await res.json();
        setPlanets([...planets, addedPlanet]);
        formElement.reset();
      } else {
        const errorData = await res.json();
        alert(`Erro ao adicionar planeta: ${errorData.error || 'Erro desconhecido'}`);
      }
    } catch (error) {
      console.error("Erro na requisição:", error);
      alert("Erro ao conectar com o servidor.");
    } finally {
      setIsLoading(false);
    }
  };

  async function handleDelete(id: number) {
    try {
      const res = await fetch(`/api/planets`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });

      if (res.ok) {
        setPlanets((currentPlanets) => currentPlanets.filter((planet) => planet.id !== id));
      } else {
        const errorData = await res.json();
        alert(`Erro ao excluir planeta: ${errorData.error || 'Erro desconhecido'}`);
      }
    } catch (error) {
      console.error("Erro na requisição:", error);
      alert("Erro ao conectar com o servidor.");
    }
  }

  return (
    <div className={styles.container}>
      <PlanetForm onSubmit={handleSubmit} isLoading={isLoading} />

      <section className={styles.planets}>
        {planets.map((planet) => (
          <PlanetItem key={planet.id} planet={planet} onDelete={handleDelete} />
        ))}
      </section>
    </div>
  )
}