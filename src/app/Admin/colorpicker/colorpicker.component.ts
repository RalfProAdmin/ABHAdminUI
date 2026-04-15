import { Component, Output, EventEmitter, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-colorpicker',
  templateUrl: './colorpicker.component.html',
  styleUrls: ['./colorpicker.component.css']
})
export class ColorpickerComponent implements OnInit {
  selectedColor: string = '#255492'; // Default color

  @Output() colorChange = new EventEmitter<string>();

  constructor(private snackBar: MatSnackBar) {}

  ngOnInit() {
    this.loadColor(); // Load initial color from local storage
  }

  onColorChange(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input?.value) {
      this.selectedColor = input.value;
      this.colorChange.emit(this.selectedColor); // Emit color change immediately
    }
  }

  saveColor() {
    console.log("Saving color: ", this.selectedColor);
    this.colorChange.emit(this.selectedColor); // Emit the saved color
    localStorage.setItem('navbarColor', this.selectedColor); // Save to local storage

    // Show snackbar after saving the color
    this.snackBar.open('Color saved successfully!', 'Close', {
      duration: 3000, // Snackbar duration in milliseconds
    });
  }

  loadColor() {
    const savedColor = localStorage.getItem('navbarColor');
    if (savedColor) {
      this.selectedColor = savedColor;
    }
  }
}
