import { Controller, Post, Body, NotFoundException } from '@nestjs/common';
import { ConsultarComprobanteService } from '../services/consultar-comprobante.service';
import { ConsultaComprobanteDto } from '../dto/consulta-comprobante.dto';

@Controller('comprobantes')
export class ComprobanteController {
  constructor(private readonly consultarService: ConsultarComprobanteService) {}

  @Post('consultar')
  async consultar(@Body() criterios: ConsultaComprobanteDto) {
    const resultado = await this.consultarService.ejecutar(criterios);
    
    if (!resultado) {
      throw new NotFoundException('No se encontró el comprobante con los criterios proporcionados.');
    }
    
    return resultado;
  }
}