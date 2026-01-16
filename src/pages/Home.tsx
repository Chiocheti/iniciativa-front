import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';

import { z } from 'zod';

import { useForm } from 'react-hook-form';

import api from '../services/api';

import type { JogadorType } from '../types/jogadorTypes';

const CreateJogadorSchema = z.object({
  nome: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres'),
  apelido: z.string().nullable().optional(),
  login: z
    .string({
      error: 'Login é obrigatório',
    })
    .nonempty('Login é obrigatório'),
  senha: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
});

type CreateJogadorType = z.infer<typeof CreateJogadorSchema>;

export default function Home() {
  const [jogadores, setJogadores] = useState<JogadorType[]>([]);

  const navigate = useNavigate();

  const getAllJogadores = useCallback(async () => {
    try {
      const { data } = await api.get<JogadorType[]>('/jogadores');

      console.log(data);
      setJogadores(data);
    } catch (error) {
      console.log(error);
    }
  }, []);

  useEffect(() => {
    getAllJogadores();
  }, [getAllJogadores]);

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<CreateJogadorType>({
    resolver: zodResolver(CreateJogadorSchema),
  });

  function handleSearch(id: string) {
    navigate(`/jogador/${id}`);
  }

  async function createJogador(data: CreateJogadorType) {
    try {
      await api.post('/jogadores', { jogador: data });

      getAllJogadores();
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div
      style={{
        padding: '20px',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px',
      }}
    >
      <h1 style={{ textAlign: 'center' }}>Lista de Jogadores</h1>

      <div
        style={{
          display: 'flex',
          gap: '20px',
        }}
      >
        {jogadores.map((jogador) => (
          <div
            key={jogador.id}
            style={{
              margin: '10px 0',
              padding: '10px',
              border: '1px solid #ccc',
              borderRadius: '5px',
              backgroundColor: '#fff',
              width: '100%',
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
            onClick={() => handleSearch(jogador.id)}
          >
            <h2>{jogador.nome}</h2>
            <h3 style={{ color: '#555' }}>{jogador.apelido}</h3>
            <button
              style={{
                padding: '5px 10px',
                backgroundColor: '#007bff',
                color: '#fff',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
              }}
            >
              <span>Ver detalhes</span>
            </button>
          </div>
        ))}
      </div>

      <form
        onSubmit={handleSubmit(createJogador)}
        style={{
          marginTop: '20px',
          padding: '20px',
          border: '1px solid #ccc',
          borderRadius: '5px',
          backgroundColor: '#fff',
        }}
      >
        <h2>Criar Jogador</h2>
        <div style={{ marginBottom: '15px' }}>
          <label>Nome</label>
          <input
            {...register('nome')}
            style={{
              width: '100%',
              padding: '8px',
              marginTop: '5px',
              borderRadius: '4px',
              border: '1px solid #ccc',
            }}
          />
          {errors.nome && (
            <small style={{ color: 'crimson' }}>{errors.nome.message}</small>
          )}
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Apelido</label>
          <input
            {...register('apelido')}
            style={{
              width: '100%',
              padding: '8px',
              marginTop: '5px',
              borderRadius: '4px',
              border: '1px solid #ccc',
            }}
          />
          {errors.apelido && (
            <small style={{ color: 'crimson' }}>{errors.apelido.message}</small>
          )}
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Login</label>
          <input
            {...register('login')}
            style={{
              width: '100%',
              padding: '8px',
              marginTop: '5px',
              borderRadius: '4px',
              border: '1px solid #ccc',
            }}
          />
          {errors.login && (
            <small style={{ color: 'crimson' }}>{errors.login.message}</small>
          )}
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Senha</label>
          <input
            {...register('senha')}
            type="password"
            style={{
              width: '100%',
              padding: '8px',
              marginTop: '5px',
              borderRadius: '4px',
              border: '1px solid #ccc',
            }}
          />
          {errors.senha && (
            <small style={{ color: 'crimson' }}>{errors.senha.message}</small>
          )}
        </div>

        <button
          type="submit"
          style={{
            padding: '10px 15px',
            backgroundColor: '#28a745',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
          }}
        >
          Criar Jogador
        </button>
      </form>
    </div>
  );
}
