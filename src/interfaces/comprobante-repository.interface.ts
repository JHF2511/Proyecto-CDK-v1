import { Comprobante } from '../model/comprobante.model';
import { ConsultaComprobanteDto } from '../dto/consulta-comprobante.dto';

// Usamos este token para la inyección de dependencias en NestJS
export const COMPROBANTE_REPOSITORY = 'COMPROBANTE_REPOSITORY';

export interface IComprobanteRepository {
  buscarPorCriterios(criterios: ConsultaComprobanteDto): Promise<Comprobante | null>;
}