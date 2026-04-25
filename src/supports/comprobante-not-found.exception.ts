import { NotFoundException } from '@nestjs/common';

export class ComprobanteNotFoundException extends NotFoundException {
  constructor() {
    super('No se encontró el comprobante con los criterios ingresados.');
  }
}