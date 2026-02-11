import { FormEventHandler } from 'react';
import styles from './styles.module.css';

interface PlanetFormProps {
  onSubmit: FormEventHandler<HTMLFormElement>;
  isLoading: boolean;
}

export function PlanetForm({ onSubmit, isLoading }: PlanetFormProps) {
  return (
    <form className={styles.planetForm} onSubmit={onSubmit}>
      <h3>Adicionar Planeta</h3>
      <div>
        <label htmlFor='name'>Nome</label>
        <input type='text' name='name' id='name' required disabled={isLoading} />
      </div>

      <div>
        <label htmlFor='description'>Descrição</label>
        <textarea name='description' id='description' required disabled={isLoading}></textarea>
      </div>

      <div>
        <label htmlFor='imageURL'>Imagem (URL)</label>
        <input type='text' name='imageURL' id='imageURL' required disabled={isLoading} />
      </div>

      <div>
        <button type='submit' disabled={isLoading}>
          {isLoading ? 'Adicionando...' : 'Adicionar Planeta'}
        </button>
      </div>
    </form>
  )
}