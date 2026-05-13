import { HttpClient } from '@angular/common/http';
import { BaseApiEndpoint } from '../../shared/infrastructure/base-api-endpoint';
import { AnomalyAlert } from '../domain/model/anomaly-alert.entity';
import { AnomalyAlertResource, AnomalyAlertsResponse } from './anomaly-alert.resource';
import { AnomalyAlertAssembler } from './anomaly-alert.assembler';
import { environment } from '../../../environments/environment';

export class AlertsApiEndpoint extends BaseApiEndpoint<
  AnomalyAlert,
  AnomalyAlertResource,
  AnomalyAlertsResponse,
  AnomalyAlertAssembler
> {
  constructor(http: HttpClient) {
    super(
      http,
      `${environment.platformProviderApiBaseUrl}${environment.platformProviderAlertsEndpointPath}`,
      new AnomalyAlertAssembler()
    );
  }
}
