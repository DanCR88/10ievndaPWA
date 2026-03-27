import { Component, OnInit } from '@angular/core';
import { Firestore, collection, addDoc, collectionData, deleteDoc, doc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  title = 'angular15-pwa';

  usuario = {
    nombre: '',
    apellido: '',
    edad: null as number | null
  };

  personas$!: Observable<any[]>;

  constructor(private firestore: Firestore) {}

  ngOnInit() {
    const ref = collection(this.firestore, 'usuarios');
    this.personas$ = collectionData(ref, { idField: 'id' });
  }

  async guardarDatos() {
    if (!this.usuario.nombre || !this.usuario.apellido || !this.usuario.edad) return;

    const ref = collection(this.firestore, 'usuarios');

    await addDoc(ref, {
      nombre: this.usuario.nombre,
      apellido: this.usuario.apellido,
      edad: this.usuario.edad
    });

    this.usuario = { nombre: '', apellido: '', edad: null };
  }

  async eliminarPersona(id: string) {
    const ref = doc(this.firestore, `usuarios/${id}`);
    await deleteDoc(ref);
  }

}

