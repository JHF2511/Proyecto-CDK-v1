import { Injectable } from '@nestjs/common';
import { IComprobanteRepository } from '../interfaces/comprobante-repository.interface';
import { Comprobante } from '../model/comprobante.model';
import { ConsultaComprobanteDto } from '../dto/consulta-comprobante.dto';

@Injectable()
export class MockComprobanteRepository implements IComprobanteRepository {
  // Datos quemados simulando la base de datos
  private comprobantesDB: Comprobante[] = [
    new Comprobante('20123456789', '2026-04-23', '01', 'F001', '000123', 1500.00, 'Empresa XYZ S.A.C'),
    new Comprobante('10987654321', '2026-04-20', '03', 'B002', '000456', 250.50, 'Juan Pérez'),
  ];

  async buscarPorCriterios(criterios: ConsultaComprobanteDto): Promise<Comprobante | null> {
    const encontrado = this.comprobantesDB.find(
      (c) =>
        c.ruc === criterios.ruc &&
        c.fecha === criterios.fecha &&
        c.tipoDocumento === criterios.tipoDocumento &&
        c.serie === criterios.serie &&
        c.correlativo === criterios.correlativo
    );
    return encontrado || null;
  }
}