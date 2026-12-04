const contenidoEntrada = `
    <h2 style="color: #5C2C16;">Actividad #32 — Ejercicios: Sistemas por Gauss y Gauss-Jordan</h2>
    <p>Resolvemos los ejercicios 37 al 52: sistemas de ecuaciones 3×3 con el método de Gauss (37–44) y con Gauss-Jordan (45–52). Cada ejercicio muestra la matriz aumentada, las operaciones entre filas y la comprobación.</p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Resumen de resultados</h3>
    <table style="margin: 15px auto; border-collapse: collapse; text-align: center; font-family: monospace; font-size: 16px; background-color: #FAF0E6; border: 2px solid #8B4513;">
        <tr style="border-bottom: 1px solid #A0522D;">
            <th style="padding: 8px 15px; color: #5C2C16; text-align: center;">#</th>
            <th style="padding: 8px 15px; color: #5C2C16; text-align: center;">Método</th>
            <th style="padding: 8px 15px; color: #5C2C16; text-align: center;">Resultado</th>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">37</td>
            <td style="padding: 8px 15px; text-align: center;">Gauss</td>
            <td style="padding: 8px 15px; text-align: center;">x = −4, y = 4, z = 2</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">38</td>
            <td style="padding: 8px 15px; text-align: center;">Gauss</td>
            <td style="padding: 8px 15px; text-align: center;">a = 1, b = 0, c = 2</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">39</td>
            <td style="padding: 8px 15px; text-align: center;">Gauss</td>
            <td style="padding: 8px 15px; text-align: center;">a = −1, b = −1, c = 2</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">40</td>
            <td style="padding: 8px 15px; text-align: center;">Gauss</td>
            <td style="padding: 8px 15px; text-align: center;">x = −1, y = 2, z = 2</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">41</td>
            <td style="padding: 8px 15px; text-align: center;">Gauss</td>
            <td style="padding: 8px 15px; text-align: center;">a = −3, b = 5, c = 1</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">42</td>
            <td style="padding: 8px 15px; text-align: center;">Gauss</td>
            <td style="padding: 8px 15px; text-align: center;">a = 4, b = 1, c = 1</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">43</td>
            <td style="padding: 8px 15px; text-align: center;">Gauss</td>
            <td style="padding: 8px 15px; text-align: center;">a = −2, b = 4, c = −2</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">44</td>
            <td style="padding: 8px 15px; text-align: center;">Gauss</td>
            <td style="padding: 8px 15px; text-align: center;">a = −6, b = −1, c = 5</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">45</td>
            <td style="padding: 8px 15px; text-align: center;">Gauss-Jordan</td>
            <td style="padding: 8px 15px; text-align: center;">Sin solución</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">46</td>
            <td style="padding: 8px 15px; text-align: center;">Gauss-Jordan</td>
            <td style="padding: 8px 15px; text-align: center;">a = 3, b = −6, c = −1</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">47</td>
            <td style="padding: 8px 15px; text-align: center;">Gauss-Jordan</td>
            <td style="padding: 8px 15px; text-align: center;">Sin solución</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">48</td>
            <td style="padding: 8px 15px; text-align: center;">Gauss-Jordan</td>
            <td style="padding: 8px 15px; text-align: center;">r = 4, s = 3, t = 4</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">49</td>
            <td style="padding: 8px 15px; text-align: center;">Gauss-Jordan</td>
            <td style="padding: 8px 15px; text-align: center;">x = 7 - z, 2y = z - 5 (z libre) (Infinitas soluciones)</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">50</td>
            <td style="padding: 8px 15px; text-align: center;">Gauss-Jordan</td>
            <td style="padding: 8px 15px; text-align: center;">r = −4, s = −1, t = 0</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">51</td>
            <td style="padding: 8px 15px; text-align: center;">Gauss-Jordan</td>
            <td style="padding: 8px 15px; text-align: center;">r = 3, s = 0, t = −1</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">52</td>
            <td style="padding: 8px 15px; text-align: center;">Gauss-Jordan</td>
            <td style="padding: 8px 15px; text-align: center;">x = 3, y = −2, z = −2</td>
        </tr>
    </table>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 37 (Gauss)</h3>
    <ul>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">6x + y - z = -22</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-x + 3y + 3z = 22</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-6x - 6z = 12</code></li>
    </ul>
    <p><strong>Matriz aumentada:</strong></p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   6    1   -1 | -22 ]
[  -1    3    3 |  22 ]
[  -6    0   -6 |  12 ]</pre>
    <ol>
        <li><strong>R1 ↔ R2</strong> (se intercambian filas para tener un pivote cómodo en la columna 1).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -1    3    3 |  22 ]
[   6    1   -1 | -22 ]
[  -6    0   -6 |  12 ]</pre>
    <ol start="2">
        <li><strong>R2 → −R2 − 6R1</strong> (elimina la columna 1 en la fila 2).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   -1     3     3 |   22 ]
[    0   -19   -17 | -110 ]
[   -6     0    -6 |   12 ]</pre>
    <ol start="3">
        <li><strong>R3 → −R3 + 6R1</strong> (elimina la columna 1 en la fila 3). Se simplifica dividiendo la fila 3 entre 6.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   -1     3     3 |   22 ]
[    0   -19   -17 | -110 ]
[    0     3     4 |   20 ]</pre>
    <ol start="4">
        <li><strong>R2 ↔ R3</strong> (se intercambian filas para tener un pivote cómodo en la columna 2).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   -1     3     3 |   22 ]
[    0     3     4 |   20 ]
[    0   -19   -17 | -110 ]</pre>
    <ol start="5">
        <li><strong>R3 → 3R3 + 19R2</strong> (elimina la columna 2 en la fila 3). Se simplifica dividiendo la fila 3 entre 25.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -1   3   3 | 22 ]
[  0   3   4 | 20 ]
[  0   0   1 |  2 ]</pre>
    <p><strong>Sustitución hacia atrás:</strong></p>
    <ul>
        <li>Fila 3: <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">z = 2</code> → <strong>z = 2</strong></li>
        <li>Fila 2: <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">3y + 4z = 20</code> → <strong>y = 4</strong></li>
        <li>Fila 1: <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-x + 3y + 3z = 22</code> → <strong>x = -4</strong></li>
    </ul>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;"><strong>Solución:</strong> x = -4, y = 4, z = 2</p>
    <p><strong>Comprobación:</strong> ✓ cumple las 3 ecuaciones originales</p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 38 (Gauss)</h3>
    <ul>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-4a - 3b - 2c = -8</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">a - 4b - 2c = -3</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">4a - 2b + c = 6</code></li>
    </ul>
    <p><strong>Matriz aumentada:</strong></p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -4  -3  -2 | -8 ]
[  1  -4  -2 | -3 ]
[  4  -2   1 |  6 ]</pre>
    <ol>
        <li><strong>R1 ↔ R2</strong> (se intercambian filas para tener un pivote cómodo en la columna 1).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1  -4  -2 | -3 ]
[ -4  -3  -2 | -8 ]
[  4  -2   1 |  6 ]</pre>
    <ol start="2">
        <li><strong>R2 → R2 + 4R1</strong> (elimina la columna 1 en la fila 2).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   1   -4   -2 |  -3 ]
[   0  -19  -10 | -20 ]
[   4   -2    1 |   6 ]</pre>
    <ol start="3">
        <li><strong>R3 → R3 − 4R1</strong> (elimina la columna 1 en la fila 3).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   1   -4   -2 |  -3 ]
[   0  -19  -10 | -20 ]
[   0   14    9 |  18 ]</pre>
    <ol start="4">
        <li><strong>R2 ↔ R3</strong> (se intercambian filas para tener un pivote cómodo en la columna 2).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   1   -4   -2 |  -3 ]
[   0   14    9 |  18 ]
[   0  -19  -10 | -20 ]</pre>
    <ol start="5">
        <li><strong>R3 → 14R3 + 19R2</strong> (elimina la columna 2 en la fila 3). Se simplifica dividiendo la fila 3 entre 31.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1  -4  -2 | -3 ]
[  0  14   9 | 18 ]
[  0   0   1 |  2 ]</pre>
    <p><strong>Sustitución hacia atrás:</strong></p>
    <ul>
        <li>Fila 3: <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">c = 2</code> → <strong>c = 2</strong></li>
        <li>Fila 2: <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">14b + 9c = 18</code> → <strong>b = 0</strong></li>
        <li>Fila 1: <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">a - 4b - 2c = -3</code> → <strong>a = 1</strong></li>
    </ul>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;"><strong>Solución:</strong> a = 1, b = 0, c = 2</p>
    <p><strong>Comprobación:</strong> ✓ cumple las 3 ecuaciones originales</p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 39 (Gauss)</h3>
    <ul>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">a + 5b - 4c = -14</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">2a - 5b - 5c = -7</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">3a + 3b + 2c = -2</code></li>
    </ul>
    <p><strong>Matriz aumentada:</strong></p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   1    5   -4 | -14 ]
[   2   -5   -5 |  -7 ]
[   3    3    2 |  -2 ]</pre>
    <ol>
        <li><strong>R2 → R2 − 2R1</strong> (elimina la columna 1 en la fila 2). Se simplifica dividiendo la fila 2 entre 3.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   1    5   -4 | -14 ]
[   0   -5    1 |   7 ]
[   3    3    2 |  -2 ]</pre>
    <ol start="2">
        <li><strong>R3 → R3 − 3R1</strong> (elimina la columna 1 en la fila 3). Se simplifica dividiendo la fila 3 entre 2.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   1    5   -4 | -14 ]
[   0   -5    1 |   7 ]
[   0   -6    7 |  20 ]</pre>
    <ol start="3">
        <li><strong>R3 → −5R3 + 6R2</strong> (elimina la columna 2 en la fila 3). Se simplifica dividiendo la fila 3 entre 29.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   1    5   -4 | -14 ]
[   0   -5    1 |   7 ]
[   0    0   -1 |  -2 ]</pre>
    <p><strong>Sustitución hacia atrás:</strong></p>
    <ul>
        <li>Fila 3: <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-c = -2</code> → <strong>c = 2</strong></li>
        <li>Fila 2: <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-5b + c = 7</code> → <strong>b = -1</strong></li>
        <li>Fila 1: <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">a + 5b - 4c = -14</code> → <strong>a = -1</strong></li>
    </ul>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;"><strong>Solución:</strong> a = -1, b = -1, c = 2</p>
    <p><strong>Comprobación:</strong> ✓ cumple las 3 ecuaciones originales</p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 40 (Gauss)</h3>
    <ul>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">6x + 6y + 5z = 16</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-6x + 6y + z = 20</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">2x - 2y + 3z = 0</code></li>
    </ul>
    <p><strong>Matriz aumentada:</strong></p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  6   6   5 | 16 ]
[ -6   6   1 | 20 ]
[  2  -2   3 |  0 ]</pre>
    <ol>
        <li><strong>R1 ↔ R3</strong> (se intercambian filas para tener un pivote cómodo en la columna 1).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2  -2   3 |  0 ]
[ -6   6   1 | 20 ]
[  6   6   5 | 16 ]</pre>
    <ol start="2">
        <li><strong>R2 → 2R2 + 6R1</strong> (elimina la columna 1 en la fila 2). Se simplifica dividiendo la fila 2 entre 20.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2  -2   3 |  0 ]
[  0   0   1 |  2 ]
[  6   6   5 | 16 ]</pre>
    <ol start="3">
        <li><strong>R3 → 2R3 − 6R1</strong> (elimina la columna 1 en la fila 3). Se simplifica dividiendo la fila 3 entre 8.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2  -2   3 |  0 ]
[  0   0   1 |  2 ]
[  0   3  -1 |  4 ]</pre>
    <ol start="4">
        <li><strong>R2 ↔ R3</strong> (se intercambian filas para tener un pivote cómodo en la columna 2).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2  -2   3 |  0 ]
[  0   3  -1 |  4 ]
[  0   0   1 |  2 ]</pre>
    <p><strong>Sustitución hacia atrás:</strong></p>
    <ul>
        <li>Fila 3: <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">z = 2</code> → <strong>z = 2</strong></li>
        <li>Fila 2: <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">3y - z = 4</code> → <strong>y = 2</strong></li>
        <li>Fila 1: <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">2x - 2y + 3z = 0</code> → <strong>x = -1</strong></li>
    </ul>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;"><strong>Solución:</strong> x = -1, y = 2, z = 2</p>
    <p><strong>Comprobación:</strong> ✓ cumple las 3 ecuaciones originales</p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 41 (Gauss)</h3>
    <ul>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-2a + b - 4c = 7</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">4a + 6b + c = 19</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-6a - 6b - 5c = -17</code></li>
    </ul>
    <p><strong>Matriz aumentada:</strong></p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -2    1   -4 |   7 ]
[   4    6    1 |  19 ]
[  -6   -6   -5 | -17 ]</pre>
    <ol>
        <li><strong>R2 → −2R2 − 4R1</strong> (elimina la columna 1 en la fila 2). Se simplifica dividiendo la fila 2 entre 2.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -2    1   -4 |   7 ]
[   0   -8    7 | -33 ]
[  -6   -6   -5 | -17 ]</pre>
    <ol start="2">
        <li><strong>R3 → −2R3 + 6R1</strong> (elimina la columna 1 en la fila 3). Se simplifica dividiendo la fila 3 entre 2.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -2    1   -4 |   7 ]
[   0   -8    7 | -33 ]
[   0    9   -7 |  38 ]</pre>
    <ol start="3">
        <li><strong>R3 → −8R3 − 9R2</strong> (elimina la columna 2 en la fila 3). Se simplifica dividiendo la fila 3 entre 7.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -2    1   -4 |   7 ]
[   0   -8    7 | -33 ]
[   0    0   -1 |  -1 ]</pre>
    <p><strong>Sustitución hacia atrás:</strong></p>
    <ul>
        <li>Fila 3: <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-c = -1</code> → <strong>c = 1</strong></li>
        <li>Fila 2: <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-8b + 7c = -33</code> → <strong>b = 5</strong></li>
        <li>Fila 1: <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-2a + b - 4c = 7</code> → <strong>a = -3</strong></li>
    </ul>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;"><strong>Solución:</strong> a = -3, b = 5, c = 1</p>
    <p><strong>Comprobación:</strong> ✓ cumple las 3 ecuaciones originales</p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 42 (Gauss)</h3>
    <ul>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">5a - 3b + 5c = 22</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-4a - b + c = -16</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">2a + 4b - c = 11</code></li>
    </ul>
    <p><strong>Matriz aumentada:</strong></p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   5   -3    5 |  22 ]
[  -4   -1    1 | -16 ]
[   2    4   -1 |  11 ]</pre>
    <ol>
        <li><strong>R1 ↔ R3</strong> (se intercambian filas para tener un pivote cómodo en la columna 1).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   2    4   -1 |  11 ]
[  -4   -1    1 | -16 ]
[   5   -3    5 |  22 ]</pre>
    <ol start="2">
        <li><strong>R2 → 2R2 + 4R1</strong> (elimina la columna 1 en la fila 2). Se simplifica dividiendo la fila 2 entre 2.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2   4  -1 | 11 ]
[  0   7  -1 |  6 ]
[  5  -3   5 | 22 ]</pre>
    <ol start="3">
        <li><strong>R3 → 2R3 − 5R1</strong> (elimina la columna 1 en la fila 3).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   2    4   -1 |  11 ]
[   0    7   -1 |   6 ]
[   0  -26   15 | -11 ]</pre>
    <ol start="4">
        <li><strong>R3 → 7R3 + 26R2</strong> (elimina la columna 2 en la fila 3). Se simplifica dividiendo la fila 3 entre 79.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2   4  -1 | 11 ]
[  0   7  -1 |  6 ]
[  0   0   1 |  1 ]</pre>
    <p><strong>Sustitución hacia atrás:</strong></p>
    <ul>
        <li>Fila 3: <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">c = 1</code> → <strong>c = 1</strong></li>
        <li>Fila 2: <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">7b - c = 6</code> → <strong>b = 1</strong></li>
        <li>Fila 1: <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">2a + 4b - c = 11</code> → <strong>a = 4</strong></li>
    </ul>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;"><strong>Solución:</strong> a = 4, b = 1, c = 1</p>
    <p><strong>Comprobación:</strong> ✓ cumple las 3 ecuaciones originales</p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 43 (Gauss)</h3>
    <ul>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-3a + 5b = 26</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-6a + 4b + c = 26</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">3a + 5b + 3c = 8</code></li>
    </ul>
    <p><strong>Matriz aumentada:</strong></p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -3   5   0 | 26 ]
[ -6   4   1 | 26 ]
[  3   5   3 |  8 ]</pre>
    <ol>
        <li><strong>R2 → −3R2 + 6R1</strong> (elimina la columna 1 en la fila 2). Se simplifica dividiendo la fila 2 entre 3.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -3   5   0 | 26 ]
[  0   6  -1 | 26 ]
[  3   5   3 |  8 ]</pre>
    <ol start="2">
        <li><strong>R3 → −3R3 − 3R1</strong> (elimina la columna 1 en la fila 3). Se simplifica dividiendo la fila 3 entre 3.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -3    5    0 |  26 ]
[   0    6   -1 |  26 ]
[   0  -10   -3 | -34 ]</pre>
    <ol start="3">
        <li><strong>R3 → 6R3 + 10R2</strong> (elimina la columna 2 en la fila 3). Se simplifica dividiendo la fila 3 entre 28.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -3   5   0 | 26 ]
[  0   6  -1 | 26 ]
[  0   0  -1 |  2 ]</pre>
    <p><strong>Sustitución hacia atrás:</strong></p>
    <ul>
        <li>Fila 3: <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-c = 2</code> → <strong>c = -2</strong></li>
        <li>Fila 2: <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">6b - c = 26</code> → <strong>b = 4</strong></li>
        <li>Fila 1: <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-3a + 5b = 26</code> → <strong>a = -2</strong></li>
    </ul>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;"><strong>Solución:</strong> a = -2, b = 4, c = -2</p>
    <p><strong>Comprobación:</strong> ✓ cumple las 3 ecuaciones originales</p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 44 (Gauss)</h3>
    <ul>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">5a - 5b - c = -30</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">5a - 6b - c = -29</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-5a + 4b - 4c = 6</code></li>
    </ul>
    <p><strong>Matriz aumentada:</strong></p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   5   -5   -1 | -30 ]
[   5   -6   -1 | -29 ]
[  -5    4   -4 |   6 ]</pre>
    <ol>
        <li><strong>R2 → 5R2 − 5R1</strong> (elimina la columna 1 en la fila 2). Se simplifica dividiendo la fila 2 entre 5.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   5   -5   -1 | -30 ]
[   0   -1    0 |   1 ]
[  -5    4   -4 |   6 ]</pre>
    <ol start="2">
        <li><strong>R3 → 5R3 + 5R1</strong> (elimina la columna 1 en la fila 3). Se simplifica dividiendo la fila 3 entre 5.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   5   -5   -1 | -30 ]
[   0   -1    0 |   1 ]
[   0   -1   -5 | -24 ]</pre>
    <ol start="3">
        <li><strong>R3 → −R3 + R2</strong> (elimina la columna 2 en la fila 3). Se simplifica dividiendo la fila 3 entre 5.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   5   -5   -1 | -30 ]
[   0   -1    0 |   1 ]
[   0    0    1 |   5 ]</pre>
    <p><strong>Sustitución hacia atrás:</strong></p>
    <ul>
        <li>Fila 3: <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">c = 5</code> → <strong>c = 5</strong></li>
        <li>Fila 2: <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-b = 1</code> → <strong>b = -1</strong></li>
        <li>Fila 1: <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">5a - 5b - c = -30</code> → <strong>a = -6</strong></li>
    </ul>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;"><strong>Solución:</strong> a = -6, b = -1, c = 5</p>
    <p><strong>Comprobación:</strong> ✓ cumple las 3 ecuaciones originales</p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 45 (Gauss-Jordan)</h3>
    <ul>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">4r - 5s - t = -20</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-r + 2s + t = -1</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-r + s = -4</code></li>
    </ul>
    <p><strong>Matriz aumentada:</strong></p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   4   -5   -1 | -20 ]
[  -1    2    1 |  -1 ]
[  -1    1    0 |  -4 ]</pre>
    <ol>
        <li><strong>R1 ↔ R2</strong> (se intercambian filas para tener un pivote cómodo en la columna 1).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -1    2    1 |  -1 ]
[   4   -5   -1 | -20 ]
[  -1    1    0 |  -4 ]</pre>
    <ol start="2">
        <li><strong>R2 → −R2 − 4R1</strong> (elimina la columna 1 en la fila 2). Se simplifica dividiendo la fila 2 entre 3.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -1   2   1 | -1 ]
[  0  -1  -1 |  8 ]
[ -1   1   0 | -4 ]</pre>
    <ol start="3">
        <li><strong>R3 → −R3 + R1</strong> (elimina la columna 1 en la fila 3).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -1   2   1 | -1 ]
[  0  -1  -1 |  8 ]
[  0   1   1 |  3 ]</pre>
    <ol start="4">
        <li><strong>R3 → −R3 − R2</strong> (elimina la columna 2 en la fila 3). Se simplifica dividiendo la fila 3 entre 11.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -1   2   1 | -1 ]
[  0  -1  -1 |  8 ]
[  0   0   0 | -1 ]</pre>
    <p>La fila <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">0 0 0 | -1</code> dice 0 = -1, imposible. <strong>El sistema es inconsistente: no tiene solución.</strong></p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 46 (Gauss-Jordan)</h3>
    <ul>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-5a - 5b + 5c = 10</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-6a - 2c = -16</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-6a + c = -19</code></li>
    </ul>
    <p><strong>Matriz aumentada:</strong></p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -5   -5    5 |  10 ]
[  -6    0   -2 | -16 ]
[  -6    0    1 | -19 ]</pre>
    <ol>
        <li><strong>R2 → −5R2 + 6R1</strong> (elimina la columna 1 en la fila 2). Se simplifica dividiendo la fila 2 entre 10.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -5   -5    5 |  10 ]
[   0   -3    4 |  14 ]
[  -6    0    1 | -19 ]</pre>
    <ol start="2">
        <li><strong>R3 → −5R3 + 6R1</strong> (elimina la columna 1 en la fila 3). Se simplifica dividiendo la fila 3 entre 5.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -5  -5   5 | 10 ]
[  0  -3   4 | 14 ]
[  0  -6   5 | 31 ]</pre>
    <ol start="3">
        <li><strong>R3 → −3R3 + 6R2</strong> (elimina la columna 2 en la fila 3). Se simplifica dividiendo la fila 3 entre 9.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -5  -5   5 | 10 ]
[  0  -3   4 | 14 ]
[  0   0   1 | -1 ]</pre>
    <ol start="4">
        <li><strong>R1 → R1 − 5R3</strong> (elimina la columna 3 en la fila 1). Se simplifica dividiendo la fila 1 entre 5.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -1  -1   0 |  3 ]
[  0  -3   4 | 14 ]
[  0   0   1 | -1 ]</pre>
    <ol start="5">
        <li><strong>R2 → R2 − 4R3</strong> (elimina la columna 3 en la fila 2). Se simplifica dividiendo la fila 2 entre 3.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -1  -1   0 |  3 ]
[  0  -1   0 |  6 ]
[  0   0   1 | -1 ]</pre>
    <ol start="6">
        <li><strong>R1 → −R1 + R2</strong> (elimina la columna 2 en la fila 1).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1   0   0 |  3 ]
[  0  -1   0 |  6 ]
[  0   0   1 | -1 ]</pre>
    <ol start="7">
        <li><strong>R2 → (−1)R2</strong> (convierte el pivote en 1).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1   0   0 |  3 ]
[  0   1   0 | -6 ]
[  0   0   1 | -1 ]</pre>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;"><strong>Solución:</strong> a = 3, b = -6, c = -1</p>
    <p><strong>Comprobación:</strong> ✓ cumple las 3 ecuaciones originales</p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 47 (Gauss-Jordan)</h3>
    <ul>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-3b - 2c = -26</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">a + 2c = 1</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">2a - 3b + 2c = 3</code></li>
    </ul>
    <p><strong>Matriz aumentada:</strong></p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   0   -3   -2 | -26 ]
[   1    0    2 |   1 ]
[   2   -3    2 |   3 ]</pre>
    <ol>
        <li><strong>R1 ↔ R2</strong> (se intercambian filas para tener un pivote cómodo en la columna 1).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   1    0    2 |   1 ]
[   0   -3   -2 | -26 ]
[   2   -3    2 |   3 ]</pre>
    <ol start="2">
        <li><strong>R3 → R3 − 2R1</strong> (elimina la columna 1 en la fila 3).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   1    0    2 |   1 ]
[   0   -3   -2 | -26 ]
[   0   -3   -2 |   1 ]</pre>
    <ol start="3">
        <li><strong>R3 → −3R3 + 3R2</strong> (elimina la columna 2 en la fila 3). Se simplifica dividiendo la fila 3 entre 81.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   1    0    2 |   1 ]
[   0   -3   -2 | -26 ]
[   0    0    0 |  -1 ]</pre>
    <p>La fila <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">0 0 0 | -1</code> dice 0 = -1, imposible. <strong>El sistema es inconsistente: no tiene solución.</strong></p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 48 (Gauss-Jordan)</h3>
    <ul>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">3r - t = 8</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-2r + s = -5</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-3r - 3s + 5t = -1</code></li>
    </ul>
    <p><strong>Matriz aumentada:</strong></p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  3   0  -1 |  8 ]
[ -2   1   0 | -5 ]
[ -3  -3   5 | -1 ]</pre>
    <ol>
        <li><strong>R1 ↔ R2</strong> (se intercambian filas para tener un pivote cómodo en la columna 1).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -2   1   0 | -5 ]
[  3   0  -1 |  8 ]
[ -3  -3   5 | -1 ]</pre>
    <ol start="2">
        <li><strong>R2 → −2R2 − 3R1</strong> (elimina la columna 1 en la fila 2).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -2   1   0 | -5 ]
[  0  -3   2 | -1 ]
[ -3  -3   5 | -1 ]</pre>
    <ol start="3">
        <li><strong>R3 → −2R3 + 3R1</strong> (elimina la columna 1 en la fila 3).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -2    1    0 |  -5 ]
[   0   -3    2 |  -1 ]
[   0    9  -10 | -13 ]</pre>
    <ol start="4">
        <li><strong>R3 → −3R3 − 9R2</strong> (elimina la columna 2 en la fila 3). Se simplifica dividiendo la fila 3 entre 12.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -2   1   0 | -5 ]
[  0  -3   2 | -1 ]
[  0   0   1 |  4 ]</pre>
    <ol start="5">
        <li><strong>R2 → R2 − 2R3</strong> (elimina la columna 3 en la fila 2). Se simplifica dividiendo la fila 2 entre 3.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -2   1   0 | -5 ]
[  0  -1   0 | -3 ]
[  0   0   1 |  4 ]</pre>
    <ol start="6">
        <li><strong>R1 → −R1 − R2</strong> (elimina la columna 2 en la fila 1). Se simplifica dividiendo la fila 1 entre 2.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1   0   0 |  4 ]
[  0  -1   0 | -3 ]
[  0   0   1 |  4 ]</pre>
    <ol start="7">
        <li><strong>R2 → (−1)R2</strong> (convierte el pivote en 1).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ 1  0  0 | 4 ]
[ 0  1  0 | 3 ]
[ 0  0  1 | 4 ]</pre>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;"><strong>Solución:</strong> r = 4, s = 3, t = 4</p>
    <p><strong>Comprobación:</strong> ✓ cumple las 3 ecuaciones originales</p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 49 (Gauss-Jordan)</h3>
    <ul>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-6y + 3z = 15</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-3x - 6y = -6</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">x - 6y + 4z = 22</code></li>
    </ul>
    <p><strong>Matriz aumentada:</strong></p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  0  -6   3 | 15 ]
[ -3  -6   0 | -6 ]
[  1  -6   4 | 22 ]</pre>
    <ol>
        <li><strong>R1 ↔ R3</strong> (se intercambian filas para tener un pivote cómodo en la columna 1).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1  -6   4 | 22 ]
[ -3  -6   0 | -6 ]
[  0  -6   3 | 15 ]</pre>
    <ol start="2">
        <li><strong>R2 → R2 + 3·R1</strong> (se elimina el −3 de la columna 1).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1  -6   4 | 22 ]
[  0 -24  12 | 60 ]
[  0  -6   3 | 15 ]</pre>
    <ol start="3">
        <li><strong>R2 → R2 ÷ (−12)</strong> y <strong>R3 → R3 ÷ (−3)</strong> (se simplifican las filas sin fracciones).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1  -6   4 | 22 ]
[  0   2  -1 | -5 ]
[  0   2  -1 | -5 ]</pre>
    <ol start="4">
        <li><strong>R3 → R3 − R2</strong> (la fila 3 queda en ceros).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1  -6   4 | 22 ]
[  0   2  -1 | -5 ]
[  0   0   0 |  0 ]</pre>
    <ol start="5">
        <li><strong>R1 → R1 + 3·R2</strong> (se elimina el −6 de la columna 2).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1   0   1 |  7 ]
[  0   2  -1 | -5 ]
[  0   0   0 |  0 ]</pre>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;"><strong>Respuesta:</strong> la última fila es <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">0 = 0</code>, así que hay <strong>infinitas soluciones</strong> (z es libre).</p>
    <ul>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">x + z = 7</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">2y - z = -5</code></li>
    </ul>
    <p><strong>Con <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">z = 2k + 1</code> (k entero): <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">x = 6 - 2k</code>, <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">y = k - 2</code>, <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">z = 2k + 1</code></strong></p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 50 (Gauss-Jordan)</h3>
    <ul>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-3s = 3</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">2r - 2s - 6t = -6</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">5r + s + 4t = -21</code></li>
    </ul>
    <p><strong>Matriz aumentada:</strong></p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   0   -3    0 |   3 ]
[   2   -2   -6 |  -6 ]
[   5    1    4 | -21 ]</pre>
    <ol>
        <li><strong>R1 ↔ R2</strong> (se intercambian filas para tener un pivote cómodo en la columna 1).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   2   -2   -6 |  -6 ]
[   0   -3    0 |   3 ]
[   5    1    4 | -21 ]</pre>
    <ol start="2">
        <li><strong>R3 → 2R3 − 5R1</strong> (elimina la columna 1 en la fila 3). Se simplifica dividiendo la fila 3 entre 2.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2  -2  -6 | -6 ]
[  0  -3   0 |  3 ]
[  0   6  19 | -6 ]</pre>
    <ol start="3">
        <li><strong>R3 → −3R3 − 6R2</strong> (elimina la columna 2 en la fila 3). Se simplifica dividiendo la fila 3 entre 57.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2  -2  -6 | -6 ]
[  0  -3   0 |  3 ]
[  0   0  -1 |  0 ]</pre>
    <ol start="4">
        <li><strong>R1 → −R1 + 6R3</strong> (elimina la columna 3 en la fila 1). Se simplifica dividiendo la fila 1 entre 2.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -1   1   0 |  3 ]
[  0  -3   0 |  3 ]
[  0   0  -1 |  0 ]</pre>
    <ol start="5">
        <li><strong>R1 → −3R1 − R2</strong> (elimina la columna 2 en la fila 1). Se simplifica dividiendo la fila 1 entre 3.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1   0   0 | -4 ]
[  0  -3   0 |  3 ]
[  0   0  -1 |  0 ]</pre>
    <ol start="6">
        <li><strong>R2 → (−1/3)R2</strong> (convierte el pivote en 1).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1   0   0 | -4 ]
[  0   1   0 | -1 ]
[  0   0  -1 |  0 ]</pre>
    <ol start="7">
        <li><strong>R3 → (−1)R3</strong> (convierte el pivote en 1).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1   0   0 | -4 ]
[  0   1   0 | -1 ]
[  0   0   1 |  0 ]</pre>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;"><strong>Solución:</strong> r = -4, s = -1, t = 0</p>
    <p><strong>Comprobación:</strong> ✓ cumple las 3 ecuaciones originales</p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 51 (Gauss-Jordan)</h3>
    <ul>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-5r + t = -16</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-2r + 2s + t = -7</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">5r + 2s + 4t = 11</code></li>
    </ul>
    <p><strong>Matriz aumentada:</strong></p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -5    0    1 | -16 ]
[  -2    2    1 |  -7 ]
[   5    2    4 |  11 ]</pre>
    <ol>
        <li><strong>R1 ↔ R2</strong> (se intercambian filas para tener un pivote cómodo en la columna 1).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -2    2    1 |  -7 ]
[  -5    0    1 | -16 ]
[   5    2    4 |  11 ]</pre>
    <ol start="2">
        <li><strong>R2 → −2R2 + 5R1</strong> (elimina la columna 1 en la fila 2).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -2   2   1 | -7 ]
[  0  10   3 | -3 ]
[  5   2   4 | 11 ]</pre>
    <ol start="3">
        <li><strong>R3 → −2R3 − 5R1</strong> (elimina la columna 1 en la fila 3).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -2    2    1 |  -7 ]
[   0   10    3 |  -3 ]
[   0  -14  -13 |  13 ]</pre>
    <ol start="4">
        <li><strong>R3 → 10R3 + 14R2</strong> (elimina la columna 2 en la fila 3). Se simplifica dividiendo la fila 3 entre 88.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -2   2   1 | -7 ]
[  0  10   3 | -3 ]
[  0   0  -1 |  1 ]</pre>
    <ol start="5">
        <li><strong>R1 → −R1 − R3</strong> (elimina la columna 3 en la fila 1). Se simplifica dividiendo la fila 1 entre 2.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1  -1   0 |  3 ]
[  0  10   3 | -3 ]
[  0   0  -1 |  1 ]</pre>
    <ol start="6">
        <li><strong>R2 → −R2 − 3R3</strong> (elimina la columna 3 en la fila 2). Se simplifica dividiendo la fila 2 entre 10.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1  -1   0 |  3 ]
[  0  -1   0 |  0 ]
[  0   0  -1 |  1 ]</pre>
    <ol start="7">
        <li><strong>R1 → −R1 + R2</strong> (elimina la columna 2 en la fila 1).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -1   0   0 | -3 ]
[  0  -1   0 |  0 ]
[  0   0  -1 |  1 ]</pre>
    <ol start="8">
        <li><strong>R1 → (−1)R1</strong> (convierte el pivote en 1).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1   0   0 |  3 ]
[  0  -1   0 |  0 ]
[  0   0  -1 |  1 ]</pre>
    <ol start="9">
        <li><strong>R2 → (−1)R2</strong> (convierte el pivote en 1).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1   0   0 |  3 ]
[  0   1   0 |  0 ]
[  0   0  -1 |  1 ]</pre>
    <ol start="10">
        <li><strong>R3 → (−1)R3</strong> (convierte el pivote en 1).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1   0   0 |  3 ]
[  0   1   0 |  0 ]
[  0   0   1 | -1 ]</pre>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;"><strong>Solución:</strong> r = 3, s = 0, t = -1</p>
    <p><strong>Comprobación:</strong> ✓ cumple las 3 ecuaciones originales</p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 52 (Gauss-Jordan)</h3>
    <ul>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">x + y - 5z = 11</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">-x - 2y - 3z = 7</code></li>
        <li><code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">6x - 5y = 28</code></li>
    </ul>
    <p><strong>Matriz aumentada:</strong></p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1   1  -5 | 11 ]
[ -1  -2  -3 |  7 ]
[  6  -5   0 | 28 ]</pre>
    <ol>
        <li><strong>R2 → R2 + R1</strong> (elimina la columna 1 en la fila 2).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1   1  -5 | 11 ]
[  0  -1  -8 | 18 ]
[  6  -5   0 | 28 ]</pre>
    <ol start="2">
        <li><strong>R3 → R3 − 6R1</strong> (elimina la columna 1 en la fila 3).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   1    1   -5 |  11 ]
[   0   -1   -8 |  18 ]
[   0  -11   30 | -38 ]</pre>
    <ol start="3">
        <li><strong>R3 → −R3 + 11R2</strong> (elimina la columna 2 en la fila 3). Se simplifica dividiendo la fila 3 entre 118.</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1   1  -5 | 11 ]
[  0  -1  -8 | 18 ]
[  0   0  -1 |  2 ]</pre>
    <ol start="4">
        <li><strong>R1 → −R1 + 5R3</strong> (elimina la columna 3 en la fila 1).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -1  -1   0 | -1 ]
[  0  -1  -8 | 18 ]
[  0   0  -1 |  2 ]</pre>
    <ol start="5">
        <li><strong>R2 → −R2 + 8R3</strong> (elimina la columna 3 en la fila 2).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -1  -1   0 | -1 ]
[  0   1   0 | -2 ]
[  0   0  -1 |  2 ]</pre>
    <ol start="6">
        <li><strong>R1 → R1 + R2</strong> (elimina la columna 2 en la fila 1).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -1   0   0 | -3 ]
[  0   1   0 | -2 ]
[  0   0  -1 |  2 ]</pre>
    <ol start="7">
        <li><strong>R1 → (−1)R1</strong> (convierte el pivote en 1).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1   0   0 |  3 ]
[  0   1   0 | -2 ]
[  0   0  -1 |  2 ]</pre>
    <ol start="8">
        <li><strong>R3 → (−1)R3</strong> (convierte el pivote en 1).</li>
    </ol>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1   0   0 |  3 ]
[  0   1   0 | -2 ]
[  0   0   1 | -2 ]</pre>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;"><strong>Solución:</strong> x = 3, y = -2, z = -2</p>
    <p><strong>Comprobación:</strong> ✓ cumple las 3 ecuaciones originales</p>
`;