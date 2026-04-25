import { Injectable, Inject } from '@nestjs/common';
import { COMPROBANTE_REPOSITORY, type IComprobanteRepository } from '../interfaces/comprobante-repository.interface';
import type { ConsultaComprobanteDto } from '../dto/consulta-comprobante.dto';
import { ComprobanteNotFoundException } from '../supports/comprobante-not-found.exception';

@Injectable()
export class ConsultarComprobanteService {
  constructor(
    @Inject(COMPROBANTE_REPOSITORY)
    private readonly repository: IComprobanteRepository,
  ) {}

  async ejecutar(criterios: ConsultaComprobanteDto) {
    const comprobante = await this.repository.buscarPorCriterios(criterios);
    
    // Criterio de aceptación 3: Si no existe, lanza el mensaje de error
    if (!comprobante) {
      throw new ComprobanteNotFoundException();
    }
    
    // Criterio de aceptación 2: Devuelve el comprobante si existe
    return comprobante;
  }
}