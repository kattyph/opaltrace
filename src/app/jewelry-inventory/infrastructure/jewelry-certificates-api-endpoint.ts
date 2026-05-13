import { HttpClient } from '@angular/common/http';
import { BaseApiEndpoint } from '../../shared/infrastructure/base-api-endpoint';
import { JewelryCertificate } from '../domain/model/jewelry-certificate.entity';
import { JewelryCertificateResource, JewelryCertificatesResponse } from './jewelry-certificate.resource';
import { JewelryCertificateAssembler } from './jewelry-certificate.assembler';
import { environment } from '../../../environments/environment';

export class JewelryCertificatesApiEndpoint extends BaseApiEndpoint<
  JewelryCertificate,
  JewelryCertificateResource,
  JewelryCertificatesResponse,
  JewelryCertificateAssembler
> {
  constructor(http: HttpClient) {
    super(
      http,
      `${environment.platformProviderApiBaseUrl}${environment.platformProviderCertificatesEndpointPath}`,
      new JewelryCertificateAssembler()
    );
  }
}
