import { api } from '../services/apiClient';

describe('apiClient', () => {
  afterEach(() => jest.resetAllMocks());

  test('listarPacientes hace GET y devuelve json', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => [{ id: 1 }],
    });

    const data = await api.listarPacientes();
    expect(data).toEqual([{ id: 1 }]);
    expect(global.fetch).toHaveBeenCalled();
  });

  test('registrarSolicitud hace POST', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ id: 7 }),
    });

    const data = await api.registrarSolicitud({ tipoEstudio: 'Hemograma' });
    expect(data.id).toBe(7);
    const [, options] = global.fetch.mock.calls[0];
    expect(options.method).toBe('POST');
  });

  test('lanza error con mensaje del BFF si la respuesta no es ok', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 404,
      json: async () => ({ mensaje: 'No encontrado' }),
    });

    await expect(api.fichaPaciente(99)).rejects.toThrow('No encontrado');
  });
});
