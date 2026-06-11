# Angular Learning Guide: React to Angular Migration

## 🎯 Core Concepts: React vs Angular

### 1. **Components**

#### React (Your Current App)

```tsx
function Header() {
  return <header>...</header>;
}
```

- Simple JavaScript functions
- Props passed as function parameters
- JSX (JavaScript XML)

#### Angular (What We're Learning)

```typescript
@Component({
  selector: "app-header", // HTML tag name <app-header>
  template: `...`, // HTML template (like JSX but separate)
  standalone: true, // Modern Angular - no NgModule needed
})
export class HeaderComponent {
  // Component logic here
}
```

**Key Difference**: Angular uses decorators (`@Component`) to define components. This metadata tells Angular how to render the component.

---

### 2. **State Management**

#### React

```tsx
const [boards, setBoards] = useState<Board[]>(initialBoards);
```

- `useState` hook
- Direct state mutation through setState
- Re-renders when state changes

#### Angular (Modern - Signals)

```typescript
export class BoardService {
  boards = signal<Board[]>(initialBoards); // Reactive state

  toggleStar(id: string) {
    this.boards.update((prev) => prev.map((b) => (b.id === id ? { ...b, isStarred: !b.isStarred } : b)));
  }
}
```

**Key Difference**: Angular uses **Signals** (new in v14+) for reactive state. Unlike React hooks, signals are objects you can pass around and update anywhere.

---

### 3. **Services & Dependency Injection**

#### React

```tsx
// Pass data through props or use Context
<BoardCard board={board} onToggleStar={handleToggleStar} />
```

#### Angular

```typescript
// Service - centralized business logic
@Injectable({ providedIn: 'root' })  // Makes it available app-wide
export class BoardService {
  boards = signal<Board[]>([]);

  constructor() {
    this.boards.set(initialBoards);
  }

  toggleStar(id: string) { ... }
}

// Component - inject service
@Component({ ... })
export class BoardCardComponent {
  boardService = inject(BoardService);  // Dependency Injection

  toggleStar(id: string) {
    this.boardService.toggleStar(id);   // Use service method
  }
}
```

**Key Advantage**: Services are singletons (one instance app-wide). No prop drilling!

---

### 4. **Routing**

#### React

```tsx
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/boards" element={<Boards />} />
</Routes>
```

#### Angular

```typescript
// app.routes.ts
export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'boards', component: BoardsComponent },
];

// In component, inject router
constructor(private router: Router) {}
navigate() {
  this.router.navigate(['/boards']);
}
```

**Similar concept**, slightly different syntax.

---

### 5. **Template & Data Binding**

#### React (JSX)

```tsx
<div>
  <h1>{title}</h1>
  {boards.map((b) => (
    <BoardCard key={b.id} board={b} />
  ))}
  <button onClick={handleCreate}>Create</button>
</div>
```

#### Angular (Templates)

```html
<!-- Interpolation: {{ }} -->
<h1>{{ title }}</h1>

<!-- Structural Directives: *ngIf, *ngFor -->
<div *ngIf="boards().length > 0">
  <div *ngFor="let board of boards()">
    <app-board-card [board]="board"></app-board-card>
  </div>
</div>

<!-- Event Binding: (event)="method()" -->
<button (click)="handleCreate()">Create</button>

<!-- Property Binding: [property]="value" -->
<app-board-card [board]="board" [isStarred]="true"></app-board-card>

<!-- Two-way Binding: [(ngModel)]="value" -->
<input [(ngModel)]="searchTerm" />
```

**Binding Syntax Cheat Sheet:**

- `{{ value }}` - Interpolation (display data)
- `[property]="value"` - Property binding (pass data to child)
- `(click)="method()"` - Event binding
- `[(ngModel)]="value"` - Two-way binding

---

### 6. **RxJS & Observables (Optional but Powerful)**

#### React

```tsx
useEffect(() => {
  fetchBoards().then(setBoards);
}, []);
```

#### Angular (Observable way)

```typescript
boards$ = this.http.get<Board[]>("/api/boards").pipe(
  catchError((error) => {
    console.error(error);
    return of([]);
  }),
);

// In template: {{ boards$ | async }}
```

**For now**, we'll use Signals (simpler). RxJS is powerful for async operations.

---

### 7. **Lifecycle Hooks**

Angular components have lifecycle hooks (like React useEffect):

```typescript
export class BoardComponent implements OnInit {
  ngOnInit() {
    // Runs once after component initializes (like useEffect with [])
  }

  ngOnDestroy() {
    // Cleanup when component is destroyed
  }
}
```

---

## 📁 Project Structure Comparison

### React

```
src/
  components/        <- Reusable UI components
  pages/            <- Page-level components
  App.tsx           <- Main app
  main.tsx          <- Entry point
```

### Angular

```
src/
  app/
    components/     <- Reusable UI components
    pages/          <- Page/feature components
    services/       <- Business logic (NEW!)
    app.component.ts <- Root component
    app.routes.ts   <- Routes configuration
  main.ts          <- Entry point
```

**Key Addition**: `services/` folder for business logic!

---

## 🔄 Migration Path

Your React components map to Angular like this:

| React             | Angular              | Purpose           |
| ----------------- | -------------------- | ----------------- |
| `Header.tsx`      | `HeaderComponent`    | Top navigation    |
| `Sidebar.tsx`     | `SidebarComponent`   | Left navigation   |
| `BoardCard.tsx`   | `BoardCardComponent` | Board display     |
| State in App      | `BoardService`       | Centralized data  |
| `useState`        | `signal()`           | Reactive state    |
| Props + callbacks | Dependency Injection | Pass data/methods |

---

## 💡 Key Takeaways

1. **Angular is more opinionated** - There's "The Angular Way" for most things
2. **Services handle business logic** - Unlike React where this might be in components
3. **Decorators add metadata** - `@Component`, `@Injectable`, etc. tell Angular about your code
4. **Signals make state simple** - Modern Angular signals are easier than RxJS for beginners
5. **Templates are separate** - HTML is in `.html` files or template strings
6. **Dependency Injection is built-in** - No Context API needed!

---

## 📚 Next Steps

1. Create `BoardService` to manage board state
2. Create `HeaderComponent`, `SidebarComponent`
3. Create `BoardCardComponent`
4. Set up routing for pages (Home, Boards, etc.)
5. Add Tailwind CSS styling
6. Implement countdown timer

Let's start with the service layer! 🚀
