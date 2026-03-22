import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { Country, CountryVote, VoteRequest } from '../models/country';
import { ApiService } from '../services/api.service';
import { AlertMessageComponent, TAlertMessage } from '../../../ui/alert-message/alert-message.component';
import { SHARED_MODULE } from '../../../shared/shared.module';
import { IconComponent } from '../../../ui/icon/icon.component';

type TMessage = {
  type: TAlertMessage;
  text: string;
};

@Component({
  selector: 'app-country',
  imports: [...SHARED_MODULE, AlertMessageComponent, IconComponent],
  templateUrl: './country.component.html',
  styleUrls: ['./country.component.css'],
})
export class CountryComponent implements OnInit {
  private fb = inject(FormBuilder);
  private api = inject(ApiService);

  buttonText = 'Submit Vote';

  voteForm: FormGroup = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    country: ['', Validators.required],
  });

  countries = signal<Country[]>([]);
  topCountries = signal<CountryVote[]>([]);
  loading = signal(false);
  message = signal<TMessage | null>(null);
  search = signal('');

  setSearch(value: string) {
    this.search.set(value);
  }

  fields = ['Country', 'Capital City', 'Region', 'Sub Region', 'Votes'];

  filteredCountries = computed(() => {
    const search = this.search().toLowerCase();

    let filtered = this.topCountries();
    if (search) {
      filtered = filtered.filter((c) => c.country.toLowerCase().includes(search));
    }

    return filtered.map((item) => {
      const countries = this.countries();
      return {
        ...countries.find((country) => country.country === item.country),
        votes: item.votes,
      } as Country & Pick<CountryVote, 'votes'>;
    });
  });

  ngOnInit() {
    this.fetchCountries();
    this.loadTopCountries();
    this.loadVote();
  }

  fetchCountries() {
    this.api.getAllCountries().subscribe({
      next: (data) => {
        this.countries.set([...data].sort((a, b) => a.country.localeCompare(b.country)));
      },
      error: () => {
        this.message.set({
          type: 'error',
          text: 'Failed to load all countries.',
        });
      },
    });
  }

  loadTopCountries() {
    this.api.getTopCountries().subscribe({
      next: (data) => {
        this.topCountries.set(data);
      },
      error: () => {
        this.message.set({
          type: 'error',
          text: 'Failed to load top countries.',
        });
      },
    });
  }

  saveVote(vote: VoteRequest) {
    localStorage.setItem('voted', JSON.stringify(vote));
  }

  loadVote() {
    const localStorageVoted = localStorage.getItem('voted');
    if (localStorageVoted) {
      this.voteForm.patchValue(JSON.parse(localStorageVoted));
      this.voteForm.disable();
      this.buttonText = 'Vote Submitted';
    }
  }

  get cantSubmitForm() {
    return this.loading() || this.voteForm.invalid || this.voteForm.disabled;
  }

  submitVote() {
    if (this.cantSubmitForm) return;
    this.loading.set(true);
    this.message.set(null);

    const vote: VoteRequest = this.voteForm.value;
    this.api.addVote(vote).subscribe({
      next: () => {
        this.saveVote(vote);
        this.message.set({
          type: 'success',
          text: 'Your vote was succesfully submitted',
        });
        this.loadTopCountries();
      },
      error: (err) => {
        // // Puede habilitar un error si se descomenta
        // this.message.set({
        //   type: 'error',
        //   text: err.error || 'Failed to submit vote.',
        // });
        this.loading.set(false);
      },
      complete: () => {
        this.loading.set(false);
      },
    });
  }

  isInvalidField(field: string): boolean {
    const control = this.voteForm.get(field);
    return !!(control && control.invalid && (control.touched || control.dirty));
  }
}
