import styles from './styles.module.css'
import Image from 'next/image'

export interface Planet {
  id: number
  name: string
  description: string
  imageURL: string
}

export interface PlanetItemProps {
  planet: Planet
  onDelete: (id: number) => void
}

export default function PlanetItem({ planet, onDelete }: PlanetItemProps) {
  // Verifica se a URL é válida para o componente Image do Next.js
  const isValidURL = planet.imageURL.startsWith('http') || planet.imageURL.startsWith('/');
  const displayImage = isValidURL ? planet.imageURL : 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?q=80&w=1200&auto=format&fit=crop'; // Fallback para uma imagem de espaço

  return (
    <div className={styles.planet}>
      <h2>{planet.name}</h2>

      <Image
        src={displayImage}
        alt={planet.name}
        width={320}
        height={180}
        className={styles.image}
        style={{ objectFit: 'cover' }}
        unoptimized={!isValidURL} // Se for fallback ou URL estranha, não tenta otimizar
      />

      <p className={styles.description}>{planet.description}</p>

      <button
        type="button"
        className={styles.deleteBtn}
        onClick={() => onDelete(planet.id)}
      >
        Excluir
      </button>
    </div>
  )
}

