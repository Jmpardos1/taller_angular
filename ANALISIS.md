# Fase 3: Preguntas de Razonamiento

**¿Por qué usamos un Observable y `.subscribe()` en lugar de simplemente asignar el resultado de `http.get()` a nuestra variable?**

http.get() no retorna datos directamente: retorna un Observable, que es una representación de una operación asíncrona futura. La petición HTTP tarda un tiempo en completarse (viaja por la red, el servidor responde, etc.). Si intentáramos asignar el resultado directamente, obtendríamos el objeto Observable en sí mismo, no los datos.

Al llamar .subscribe(), le indicamos a Angular que ejecute la petición y que, cuando los datos lleguen, ejecute la función callback con esos datos. Mientras tanto, el hilo principal no se bloquea: el componente sigue funcionando y la interfaz permanece responsiva.

En resumen: http.get() es una promesa de datos; .subscribe() es el mecanismo para "escuchar" y reaccionar cuando esa promesa se cumple.

---

**¿Qué sucede si olvidamos declarar `SerieListComponent` en el arreglo `declarations` del módulo, pero intentamos usar su selector en `app.component.html`?**

Angular lanzará un error de compilación (o en tiempo de ejecución si la compilación JIT está activa). Esto ocurre porque Angular utiliza los módulos como unidades de compilación. Cuando procesa un template HTML, solo reconoce los selectores de los componentes que han sido declarados en el módulo actual o exportados por un módulo importado. Si el componente no está declarado en ningún módulo visible, Angular no sabe que ese selector corresponde a un componente y trata la etiqueta como un elemento HTML desconocido, resultando en error.

La solución es siempre declarar el componente en su módulo (declarations: [SerieListComponent]) y, si se necesita usar desde otro módulo, también exportarlo (exports: [SerieListComponent]).
