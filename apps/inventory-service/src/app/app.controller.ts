import { Controller, Get, Inject } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  // Use @Inject to be explicit
  constructor(@Inject(AppService) private readonly appService: AppService) {
    // quick sanity log (should be true)
    // console.log('AppService injected?', !!appService);
  }

  @Get()
  getData() {
    return this.appService.getData();
  }
}

// import { Controller, Get } from '@nestjs/common';
// import { AppService } from './app.service';

// @Controller()
// export class AppController {
//   constructor(private readonly appService: AppService) {}

//   @Get()
//   getData() {
//     return this.appService.getData();
//   }
// }
