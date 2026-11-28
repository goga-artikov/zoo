import { Injectable } from '@nestjs/common';

@Injectable()
export class CatService {
  public getHello(): string {
    return 'MYAU';
  }

  public introduce(): string {
    return 'May name iz Bezbet';
  }
}
