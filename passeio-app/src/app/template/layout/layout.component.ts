import { Component, OnInit } from '@angular/core';
import { LayoutProps } from './layoutprops';
import { ActivatedRoute, Router } from '@angular/router';
import { filter, map } from 'rxjs'

@Component({
  selector: 'app-layout',
  standalone: false,
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class LayoutComponent implements OnInit {
  props: LayoutProps = { titulo: '', subTitulo: '' };

  constructor(
    private router: Router,
    private activateRote: ActivatedRoute
  ){}

  ngOnInit(): void {
    this.router.events
    .pipe(
      filter( () => this.activateRote.firstChild !== null ),
      map( () => this.obterPropiedadeLayout() )
    ).subscribe((props: LayoutProps) => this.props = props )
  }

  obterPropiedadeLayout() : LayoutProps {
    let rotaFilha = this.activateRote.firstChild;

    while(rotaFilha?.firstChild) {
      rotaFilha = rotaFilha.firstChild;
    }

    return rotaFilha?.snapshot.data as LayoutProps;
  }
}
