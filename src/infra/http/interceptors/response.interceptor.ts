import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

interface ApiResponse<T> {
  statusCode: number;
  success: boolean;
  payload: T | object;
  message: string;
  errors: string[];
}

@Injectable()
export class ResponseInterceptor<T>
  implements NestInterceptor<T, ApiResponse<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler<T>,
  ): Observable<ApiResponse<T>> {
    const httpContext = context.switchToHttp();
    const response = httpContext.getResponse();

    return next.handle().pipe(
      map((data) => {
        return this.formatResponse(response.statusCode, data);
      }),
    );
  }

  //Formata a resposta para manter um padrão em toda a API.
  private formatResponse(statusCode: number, data: T | null): ApiResponse<T> {
    return {
      statusCode,
      success: this.isSuccessStatus(statusCode),
      payload: data || {},
      message: 'Request successful',
      errors: [],
    };
  }

  /**
   * Verifica se o status HTTP é de sucesso (2xx).
   */
  private isSuccessStatus(statusCode: number): boolean {
    return statusCode >= 200 && statusCode < 300;
  }
}
