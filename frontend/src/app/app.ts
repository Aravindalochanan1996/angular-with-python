import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { BackendService } from './backend.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HttpClientModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
  providers: [BackendService]
})
export class App {
  protected readonly title = signal('frontend');
  
  constructor(private backendService: BackendService) {}

  callBackend() {
    this.backendService.getGreeting().subscribe(
      (response) => {
        alert(`Alert from Backend: ${response.message}`);
        console.log('Backend response:', response);
      },
      (error) => {
        alert('Error calling backend: ' + error.message);
        console.error('Error:', error);
      }
    );
  }
}
