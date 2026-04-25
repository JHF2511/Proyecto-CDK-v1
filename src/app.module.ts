import { Module } from '@nestjs/common';
import { ComprobanteController } from './api/comprobante.controller';
import { ConsultarComprobanteService } from './services/consultar-comprobante.service';
import { MockComprobanteRepository } from './infra/mock-comprobante.repository';
import { COMPROBANTE_REPOSITORY } from './interfaces/comprobante-repository.interface';

@Module({
  imports: [],
  controllers: [ComprobanteController],
  providers: [
    ConsultarComprobanteService,
    {
      // Inversión de dependencias: Le decimos a NestJS que cuando el servicio
      // pida el COMPROBANTE_REPOSITORY, le inyecte el MockComprobanteRepository
      provide: COMPROBANTE_REPOSITORY,
      useClass: MockComprobanteRepository,
    },
  ],
})
export class AppModule {}