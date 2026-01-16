import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';

import { z } from 'zod';

import { useForm } from 'react-hook-form';

import api from '../services/api';

import type { JogadorType } from '../types/jogadorTypes';

const classes = ['GUERREIRO', 'LADINO', 'MAGO'] as const;
const racas = ['HUMANO', 'ELFO', 'ANAO'] as const;

const CreatePersonagemSchema = z.object({
  nome: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres'),
  raca: z.enum(racas),
  classe: z.enum(classes),
  level: z
    .number()
    .min(1, 'Level deve ser no mínimo 1')
    .max(12, 'Level deve ser no máximo 12'),
});

type CreatePersonagemType = z.infer<typeof CreatePersonagemSchema>;

export default function Jogador() {
  const [jogador, setJogador] = useState<JogadorType | null>(null);

  const navigate = useNavigate();

  const { id } = useParams();

  const getJogador = useCallback(async () => {
    try {
      const { data } = await api.get<JogadorType>('/jogadores/' + id);

      setJogador(data);
    } catch (error) {
      console.log(error);
    }
  }, [id]);

  useEffect(() => {
    getJogador();
  }, [getJogador]);

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<CreatePersonagemType>({
    resolver: zodResolver(CreatePersonagemSchema),
  });

  async function createPersonagem(data: CreatePersonagemType) {
    try {
      await api.post('/personagens', {
        personagem: { ...data, jogadoresId: jogador?.id },
      });

      getJogador();
    } catch (error) {
      console.log(error);
    }
  }

  async function deletarPersonagem(personagemId: string) {
    try {
      await api.delete('/personagens/' + personagemId);

      getJogador();
    } catch (error) {
      console.log(error);
    }
  }

  return jogador ? (
    <div
      style={{
        padding: '20px',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px',
      }}
    >
      <div
        style={{
          display: 'flex',
          gap: '20px',
          marginBottom: '30px',
        }}
      >
        <button
          onClick={() => navigate('/')}
          style={{
            padding: '10px 20px',
            backgroundColor: '#6c757d',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
            transition: 'background-color 0.3s',
          }}
          onMouseOver={(e) =>
            (e.currentTarget.style.backgroundColor = '#5a6268')
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.backgroundColor = '#6c757d')
          }
        >
          VOLTAR
        </button>

        <div
          style={{
            margin: '10px 0',
            padding: '20px',
            border: '2px solid #007bff',
            borderRadius: '8px',
            backgroundColor: '#fff',
            width: '100%',
            textAlign: 'center',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
          }}
        >
          <h2 style={{ color: '#333', marginBottom: '10px' }}>
            {jogador.nome}
          </h2>

          <h3
            style={{
              color: '#666',
              marginBottom: '20px',
              fontWeight: 'normal',
            }}
          >
            {jogador.apelido}
          </h3>
        </div>
      </div>

      <h1 style={{ textAlign: 'center' }}>Personagens</h1>
      {jogador.personagens && jogador.personagens.length > 0 ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '20px',
            marginBottom: '30px',
          }}
        >
          {jogador.personagens.map((personagem) => (
            <div
              key={personagem.id}
              style={{
                padding: '20px',
                border: '2px solid #007bff',
                borderRadius: '8px',
                backgroundColor: '#fff',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
              }}
            >
              <h3 style={{ color: '#333', marginBottom: '10px' }}>
                {personagem.nome}
              </h3>
              <p style={{ margin: '8px 0', color: '#666' }}>
                <strong>Raça:</strong> {personagem.raca}
              </p>
              <p style={{ margin: '8px 0', color: '#666' }}>
                <strong>Classe:</strong> {personagem.classe}
              </p>
              <p style={{ margin: '8px 0', color: '#666' }}>
                <strong>Level:</strong> {personagem.level}
              </p>
              <button
                onClick={() => deletarPersonagem(personagem.id)}
                style={{
                  width: '100%',
                  padding: '10px',
                  marginTop: '15px',
                  backgroundColor: '#dc3545',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  transition: 'background-color 0.3s',
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor = '#c82333')
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor = '#dc3545')
                }
              >
                Deletar
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ textAlign: 'center', color: '#999', marginBottom: '30px' }}>
          Nenhum personagem criado ainda
        </p>
      )}

      <h1 style={{ textAlign: 'center' }}>Cria Personagens</h1>

      <form
        onSubmit={handleSubmit(createPersonagem)}
        style={{
          marginTop: '20px',
          padding: '30px',
          border: '2px solid #007bff',
          borderRadius: '8px',
          backgroundColor: '#fff',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
          maxWidth: '500px',
          margin: '20px auto',
        }}
      >
        <h2
          style={{ color: '#333', marginBottom: '25px', textAlign: 'center' }}
        >
          Criar Personagem
        </h2>

        <div style={{ marginBottom: '20px' }}>
          <label
            style={{
              display: 'block',
              marginBottom: '8px',
              fontWeight: 'bold',
              color: '#333',
            }}
          >
            Nome
          </label>
          <input
            {...register('nome')}
            placeholder="Digite o nome do personagem"
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '4px',
              border: '1px solid #ddd',
              fontSize: '14px',
              boxSizing: 'border-box',
            }}
          />
          {errors.nome && (
            <small
              style={{ color: 'crimson', display: 'block', marginTop: '5px' }}
            >
              {errors.nome.message}
            </small>
          )}
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label
            style={{
              display: 'block',
              marginBottom: '8px',
              fontWeight: 'bold',
              color: '#333',
            }}
          >
            Raça
          </label>
          <select
            {...register('raca')}
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '4px',
              border: '1px solid #ddd',
              fontSize: '14px',
              boxSizing: 'border-box',
            }}
          >
            <option value="">Selecione uma raça</option>
            {racas.map((raca) => (
              <option key={raca} value={raca}>
                {raca}
              </option>
            ))}
          </select>
          {errors.raca && (
            <small
              style={{ color: 'crimson', display: 'block', marginTop: '5px' }}
            >
              {errors.raca.message}
            </small>
          )}
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label
            style={{
              display: 'block',
              marginBottom: '8px',
              fontWeight: 'bold',
              color: '#333',
            }}
          >
            Classe
          </label>
          <select
            {...register('classe')}
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '4px',
              border: '1px solid #ddd',
              fontSize: '14px',
              boxSizing: 'border-box',
            }}
          >
            <option value="">Selecione uma classe</option>
            {classes.map((classe) => (
              <option key={classe} value={classe}>
                {classe}
              </option>
            ))}
          </select>
          {errors.classe && (
            <small
              style={{ color: 'crimson', display: 'block', marginTop: '5px' }}
            >
              {errors.classe.message}
            </small>
          )}
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label
            style={{
              display: 'block',
              marginBottom: '8px',
              fontWeight: 'bold',
              color: '#333',
            }}
          >
            Level
          </label>
          <input
            type="number"
            {...register('level', { valueAsNumber: true })}
            placeholder="1-12"
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '4px',
              border: '1px solid #ddd',
              fontSize: '14px',
              boxSizing: 'border-box',
            }}
          />
          {errors.level && (
            <small
              style={{ color: 'crimson', display: 'block', marginTop: '5px' }}
            >
              {errors.level.message}
            </small>
          )}
        </div>

        <button
          type="submit"
          style={{
            width: '100%',
            padding: '12px',
            backgroundColor: '#28a745',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
            transition: 'background-color 0.3s',
          }}
          onMouseOver={(e) =>
            (e.currentTarget.style.backgroundColor = '#218838')
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.backgroundColor = '#28a745')
          }
        >
          Criar Personagem
        </button>
      </form>
    </div>
  ) : null;
}
