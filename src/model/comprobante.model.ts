export class Comprobante {
  constructor(
    public ruc: string,
    public fecha: string, // Formato sugerido: 'YYYY-MM-DD'
    public tipoDocumento: string,
    public serie: string,
    public correlativo: string,
    public total: number, // Campo extra para visualizar el resultado
    public clienteNombre: string
  ) {}
}