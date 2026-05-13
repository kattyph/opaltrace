import { HttpClient } from '@angular/common/http';
import { BaseApiEndpoint } from '../../shared/infrastructure/base-api-endpoint';
import { JewelryProduct } from '../domain/model/jewelry-product.entity';
import { JewelryProductResource, JewelryProductsResponse } from './jewelry-product.resource';
import { JewelryProductAssembler } from './jewelry-product.assembler';
import { environment } from '../../../environments/environment';

export class JewelryProductsApiEndpoint extends BaseApiEndpoint<
  JewelryProduct,
  JewelryProductResource,
  JewelryProductsResponse,
  JewelryProductAssembler
> {
  constructor(http: HttpClient) {
    super(
      http,
      `${environment.platformProviderApiBaseUrl}${environment.platformProviderJewelryProductsEndpointPath}`,
      new JewelryProductAssembler()
    );
  }
}
