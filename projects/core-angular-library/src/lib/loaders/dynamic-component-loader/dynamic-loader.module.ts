import { NgModule } from '@angular/core';
import { DynamicLoaderComponent } from './dynamic-loader.component';

@NgModule({
  imports: [DynamicLoaderComponent], // Importa il componente standalone
  exports: [DynamicLoaderComponent], // Lo esporta per l'uso in altri moduli
})
export class DynamicLoaderModule {}
