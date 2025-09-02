import { Status } from '@application/entities/class/class-entities';

export function mapStatus(value: string): Status {
  if (value === 'DISPONIVEL') return Status.DISPONIVEL;
  return Status.ENCERRADO;
}
