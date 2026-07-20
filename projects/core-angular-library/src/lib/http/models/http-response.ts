export interface ResponseSummary {
  code: string;
  error: boolean;
  messages: string[];
}

export interface HttpResponse<TPayload> {
  payload: TPayload;
  summary: ResponseSummary;
  severity: Severity;
}

export enum Severity {
  Low = 'LOW',
  High = 'HIGH',
}

type PaginationInformation = {
  totalCount: number;
  page: number;
  pageSize: number;
};

interface HttpResponseListPayload {
  pageInfo?: PaginationInformation;
  totalRows: number;
}

export interface HttpResponseList<TPayload>
  extends HttpResponse<Array<TPayload>>,
    HttpResponseListPayload {}
// export type HttpResponseList<TPayload> = HttpResponse<Array<TPayload> & HttpResponseListPayload>;
