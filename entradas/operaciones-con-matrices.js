const contenidoEntrada = `
    <h2 style="color: #5C2C16;">Actividad #26 — Ejercicios: Operaciones con matrices</h2>
    <p>En esta actividad resolvemos 20 ejercicios de matrices: sumas, restas, multiplicación por un escalar, producto de matrices, y el cálculo de determinantes e inversas por cofactores.</p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 1</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ −6 ]   [  5 ]   [  6 ]
[ −2 ] + [ −4 ] + [  2 ] = ?
[ −6 ]   [ −5 ]   [  6 ]
[ −3 ]   [  6 ]   [ −3 ]</pre>
    <p><strong>Primera suma (matriz 1 + matriz 2):</strong></p>
    <ul>
        <li>−6 + 5 = −1</li>
        <li>−2 + (−4) = −6</li>
        <li>−6 + (−5) = −11</li>
        <li>−3 + 6 = 3</li>
    </ul>
    <p><strong>Segunda suma (resultado + matriz 3):</strong></p>
    <ul>
        <li>−1 + 6 = 5</li>
        <li>−6 + 2 = −4</li>
        <li>−11 + 6 = −5</li>
        <li>3 + (−3) = 0</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  5 ]
[ −4 ]
[ −5 ]
[  0 ]</pre>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 2</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ −1   3 ]   (  [ 4   5 ]   [ −3  −3 ]  )
[ −6  −1 ] − (  [ 0  −6 ] − [  6  −4 ]  )</pre>
    <p><strong>Paréntesis primero:</strong></p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ 4   5 ]   [ −3  −3 ]   [ 4 − (−3)    5 − (−3) ]   [ 4 + 3    5 + 3 ]   [  7   8 ]
[ 0  −6 ] − [  6  −4 ] = [ 0 − 6      −6 − (−4) ] = [ 0 − 6   −6 + 4 ] = [ −6  −2 ]</pre>
    <p><strong>Resta final:</strong></p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ −1   3 ]   [  7   8 ]   [ −1 − 7    3 − 8  ]   [ −8  −5 ]
[ −6  −1 ] − [ −6  −2 ] = [ −6 − (−6) −1 − (−2) ] = [  0   1 ]</pre>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ −8  −5 ]
[  0   1 ]</pre>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 3</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ −4   6  −3   5 ] − [ −4  −5  −5   3 ] + [ 4   4   5  −5 ]</pre>
    <p><strong>Resta (matriz 1 − matriz 2):</strong></p>
    <ul>
        <li>−4 − (−4) = 0</li>
        <li>6 − (−5) = 11</li>
        <li>−3 − (−5) = 2</li>
        <li>5 − 3 = 2</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ 0   11   2   2 ]</pre>
    <p><strong>Suma (resultado + matriz 3):</strong></p>
    <ul>
        <li>0 + 4 = 4</li>
        <li>11 + 4 = 15</li>
        <li>2 + 5 = 7</li>
        <li>2 + (−5) = −3</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ 4   15   7   −3 ]</pre>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 4</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ 0   0 ] − [ 5   4 ] + [ −4  −3 ]</pre>
    <p><strong>Resta:</strong></p>
    <ul>
        <li>0 − 5 = −5</li>
        <li>0 − 4 = −4</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ −5  −4 ]</pre>
    <p><strong>Suma:</strong></p>
    <ul>
        <li>−5 + (−4) = −9</li>
        <li>−4 + (−3) = −7</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ −9  −7 ]</pre>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 5</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">−3 · ( −2 · [ −5   2   2  −5 ] )</pre>
    <p><strong>Paréntesis primero:</strong></p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">−2 · [ −5   2   2  −5 ] = [ 10  −4  −4  10 ]</pre>
    <p><strong>Después:</strong></p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">−3 · [ 10  −4  −4  10 ] = [ −30   12   12  −30 ]</pre>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ −30   12   12   −30 ]</pre>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 6</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">5 · ( −4 · [ 2  −2   0 ] )</pre>
    <p><strong>Paréntesis primero:</strong></p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">−4 · [ 2  −2   0 ] = [ −8   8   0 ]</pre>
    <p><strong>Después:</strong></p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">5 · [ −8   8   0 ] = [ −40   40   0 ]</pre>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ −40   40   0 ]</pre>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 7</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">        ( [ −2  −4 ] )
5 ·  ( 2 · [ −1  −5 ] )
        ( [ −1  −5 ] )</pre>
    <p><strong>Paréntesis primero:</strong></p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">    [ −2  −4 ]   [ −4   −8 ]
2 · [ −1  −5 ] = [ −2  −10 ]
    [ −1  −5 ]   [ −2  −10 ]</pre>
    <p><strong>Después:</strong></p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">    [ −4   −8 ]   [ −20  −40 ]
5 · [ −2  −10 ] = [ −10  −50 ]
    [ −2  −10 ]   [ −10  −50 ]</pre>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ −20  −40 ]
[ −10  −50 ]
[ −10  −50 ]</pre>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 8</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">−3 · ( 3 · [  6 ] )
           [ −1 ]</pre>
    <p><strong>Paréntesis primero:</strong></p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">    [  6 ]   [ 18 ]
3 · [ −1 ] = [ −3 ]</pre>
    <p><strong>Después:</strong></p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">     [ 18 ]   [ −54 ]
−3 · [ −3 ] = [   9 ]</pre>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ −54 ]
[   9 ]</pre>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 9</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ 0   5 ]   (  [ 4  0 ]   [ −2   1   2  −3 ]  )
[ 2  −4 ] · (  [ 2  1 ] · [  4  −2   3   2 ]  )</pre>
    <p><strong>Paréntesis primero</strong> (2×2 por 2×4 da 2×4):</p>
    <p>Fila 1 de la primera matriz [4  0]:</p>
    <ul>
        <li>4·(−2) + 0·4 = −8 + 0 = <strong>−8</strong></li>
        <li>4·1 + 0·(−2) = 4 + 0 = <strong>4</strong></li>
        <li>4·2 + 0·3 = 8 + 0 = <strong>8</strong></li>
        <li>4·(−3) + 0·2 = −12 + 0 = <strong>−12</strong></li>
    </ul>
    <p>Fila 2 de la primera matriz [2  1]:</p>
    <ul>
        <li>2·(−2) + 1·4 = −4 + 4 = <strong>0</strong></li>
        <li>2·1 + 1·(−2) = 2 − 2 = <strong>0</strong></li>
        <li>2·2 + 1·3 = 4 + 3 = <strong>7</strong></li>
        <li>2·(−3) + 1·2 = −6 + 2 = <strong>−4</strong></li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ −8   4   8  −12 ]
[  0   0   7   −4 ]</pre>
    <p><strong>Producto final</strong> (2×2 por 2×4 da 2×4):</p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ 0   5 ]   [ −8   4   8  −12 ]
[ 2  −4 ] · [  0   0   7   −4 ]</pre>
    <p>Fila 1 [0  5]:</p>
    <ul>
        <li>0·(−8) + 5·0 = 0 + 0 = <strong>0</strong></li>
        <li>0·4 + 5·0 = 0 + 0 = <strong>0</strong></li>
        <li>0·8 + 5·7 = 0 + 35 = <strong>35</strong></li>
        <li>0·(−12) + 5·(−4) = 0 − 20 = <strong>−20</strong></li>
    </ul>
    <p>Fila 2 [2  −4]:</p>
    <ul>
        <li>2·(−8) + (−4)·0 = −16 + 0 = <strong>−16</strong></li>
        <li>2·4 + (−4)·0 = 8 + 0 = <strong>8</strong></li>
        <li>2·8 + (−4)·7 = 16 − 28 = <strong>−12</strong></li>
        <li>2·(−12) + (−4)·(−4) = −24 + 16 = <strong>−8</strong></li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   0   0   35  −20 ]
[ −16   8  −12   −8 ]</pre>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 10</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ 1   2 ]   (  [ 4   2 ]   [ −1   3 ]  )
[ 3  −4 ] · (  [ 2  −5 ] · [  1   2 ]  )
[ 2  −4 ]</pre>
    <p><strong>Paréntesis primero</strong> (2×2 por 2×2):</p>
    <p>Fila 1 [4  2]:</p>
    <ul>
        <li>4·(−1) + 2·1 = −4 + 2 = <strong>−2</strong></li>
        <li>4·3 + 2·2 = 12 + 4 = <strong>16</strong></li>
    </ul>
    <p>Fila 2 [2  −5]:</p>
    <ul>
        <li>2·(−1) + (−5)·1 = −2 − 5 = <strong>−7</strong></li>
        <li>2·3 + (−5)·2 = 6 − 10 = <strong>−4</strong></li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ −2   16 ]
[ −7   −4 ]</pre>
    <p><strong>Producto final</strong> (3×2 por 2×2 da 3×2):</p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ 1   2 ]   [ −2   16 ]
[ 3  −4 ] · [ −7   −4 ]
[ 2  −4 ]</pre>
    <p>Fila 1 [1  2]:</p>
    <ul>
        <li>1·(−2) + 2·(−7) = −2 − 14 = <strong>−16</strong></li>
        <li>1·16 + 2·(−4) = 16 − 8 = <strong>8</strong></li>
    </ul>
    <p>Fila 2 [3  −4]:</p>
    <ul>
        <li>3·(−2) + (−4)·(−7) = −6 + 28 = <strong>22</strong></li>
        <li>3·16 + (−4)·(−4) = 48 + 16 = <strong>64</strong></li>
    </ul>
    <p>Fila 3 [2  −4]:</p>
    <ul>
        <li>2·(−2) + (−4)·(−7) = −4 + 28 = <strong>24</strong></li>
        <li>2·16 + (−4)·(−4) = 32 + 16 = <strong>48</strong></li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ −16    8 ]
[  22   64 ]
[  24   48 ]</pre>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 11</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ 5  −2   5   6 ]   (  [  3   1 ]
[ 1  −5   6   4 ] · (  [  4  −1 ]  ·  [  0   1 ]  )
                       [ −1  −3 ]     [ −1   0 ]
                       [ −2  −1 ]</pre>
    <p><strong>Paréntesis primero</strong> (4×2 por 2×2 da 4×2):</p>
    <p>Fila 1 [3  1]:</p>
    <ul>
        <li>3·0 + 1·(−1) = 0 − 1 = <strong>−1</strong></li>
        <li>3·1 + 1·0 = 3 + 0 = <strong>3</strong></li>
    </ul>
    <p>Fila 2 [4  −1]:</p>
    <ul>
        <li>4·0 + (−1)·(−1) = 0 + 1 = <strong>1</strong></li>
        <li>4·1 + (−1)·0 = 4 + 0 = <strong>4</strong></li>
    </ul>
    <p>Fila 3 [−1  −3]:</p>
    <ul>
        <li>(−1)·0 + (−3)·(−1) = 0 + 3 = <strong>3</strong></li>
        <li>(−1)·1 + (−3)·0 = −1 + 0 = <strong>−1</strong></li>
    </ul>
    <p>Fila 4 [−2  −1]:</p>
    <ul>
        <li>(−2)·0 + (−1)·(−1) = 0 + 1 = <strong>1</strong></li>
        <li>(−2)·1 + (−1)·0 = −2 + 0 = <strong>−2</strong></li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ −1   3 ]
[  1   4 ]
[  3  −1 ]
[  1  −2 ]</pre>
    <p><strong>Producto final</strong> (2×4 por 4×2 da 2×2):</p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ 5  −2   5   6 ]   [ −1   3 ]
[ 1  −5   6   4 ] · [  1   4 ]
                    [  3  −1 ]
                    [  1  −2 ]</pre>
    <p>Fila 1 [5  −2  5  6]:</p>
    <ul>
        <li>5·(−1) + (−2)·1 + 5·3 + 6·1 = −5 − 2 + 15 + 6 = <strong>14</strong></li>
        <li>5·3 + (−2)·4 + 5·(−1) + 6·(−2) = 15 − 8 − 5 − 12 = <strong>−10</strong></li>
    </ul>
    <p>Fila 2 [1  −5  6  4]:</p>
    <ul>
        <li>1·(−1) + (−5)·1 + 6·3 + 4·1 = −1 − 5 + 18 + 4 = <strong>16</strong></li>
        <li>1·3 + (−5)·4 + 6·(−1) + 4·(−2) = 3 − 20 − 6 − 8 = <strong>−31</strong></li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ 14  −10 ]
[ 16  −31 ]</pre>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 12</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  0  −4 ]   (                                [ 4   0 ]  )
[  1  −4 ] · (  [ −3  −1  −2   3 ]     ·      [ 1  −5 ]  )
[ −1   5 ]      [ −1  −4  −3   5 ]            [ 2   5 ]
[ −3   4 ]                                    [ 2   1 ]</pre>
    <p><strong>Paréntesis primero</strong> (2×4 por 4×2 da 2×2):</p>
    <p>Fila 1 [−3  −1  −2  3]:</p>
    <ul>
        <li>(−3)·4 + (−1)·1 + (−2)·2 + 3·2 = −12 − 1 − 4 + 6 = <strong>−11</strong></li>
        <li>(−3)·0 + (−1)·(−5) + (−2)·5 + 3·1 = 0 + 5 − 10 + 3 = <strong>−2</strong></li>
    </ul>
    <p>Fila 2 [−1  −4  −3  5]:</p>
    <ul>
        <li>(−1)·4 + (−4)·1 + (−3)·2 + 5·2 = −4 − 4 − 6 + 10 = <strong>−4</strong></li>
        <li>(−1)·0 + (−4)·(−5) + (−3)·5 + 5·1 = 0 + 20 − 15 + 5 = <strong>10</strong></li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ −11   −2 ]
[  −4   10 ]</pre>
    <p><strong>Producto final</strong> (4×2 por 2×2 da 4×2):</p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  0  −4 ]   [ −11   −2 ]
[  1  −4 ] · [  −4   10 ]
[ −1   5 ]
[ −3   4 ]</pre>
    <p>Fila 1 [0  −4]:</p>
    <ul>
        <li>0·(−11) + (−4)·(−4) = 0 + 16 = <strong>16</strong></li>
        <li>0·(−2) + (−4)·10 = 0 − 40 = <strong>−40</strong></li>
    </ul>
    <p>Fila 2 [1  −4]:</p>
    <ul>
        <li>1·(−11) + (−4)·(−4) = −11 + 16 = <strong>5</strong></li>
        <li>1·(−2) + (−4)·10 = −2 − 40 = <strong>−42</strong></li>
    </ul>
    <p>Fila 3 [−1  5]:</p>
    <ul>
        <li>(−1)·(−11) + 5·(−4) = 11 − 20 = <strong>−9</strong></li>
        <li>(−1)·(−2) + 5·10 = 2 + 50 = <strong>52</strong></li>
    </ul>
    <p>Fila 4 [−3  4]:</p>
    <ul>
        <li>(−3)·(−11) + 4·(−4) = 33 − 16 = <strong>17</strong></li>
        <li>(−3)·(−2) + 4·10 = 6 + 40 = <strong>46</strong></li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  16  −40 ]
[   5  −42 ]
[  −9   52 ]
[  17   46 ]</pre>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Resumen de resultados</h3>
    <table style="margin: 15px auto; border-collapse: collapse; text-align: center; font-family: monospace; font-size: 16px; background-color: #FAF0E6; border: 2px solid #8B4513;">
        <tr style="border-bottom: 1px solid #A0522D;">
            <th style="padding: 8px 15px; color: #5C2C16; text-align: center;">Ejercicio</th>
            <th style="padding: 8px 15px; color: #5C2C16; text-align: left;">Resultado</th>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">1</td>
            <td style="padding: 8px 15px; text-align: left;">[5  −4  −5  0]ᵀ (columna)</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">2</td>
            <td style="padding: 8px 15px; text-align: left;">[−8 −5; 0 1]</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">3</td>
            <td style="padding: 8px 15px; text-align: left;">[4  15  7  −3]</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">4</td>
            <td style="padding: 8px 15px; text-align: left;">[−9  −7]</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">5</td>
            <td style="padding: 8px 15px; text-align: left;">[−30  12  12  −30]</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">6</td>
            <td style="padding: 8px 15px; text-align: left;">[−40  40  0]</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">7</td>
            <td style="padding: 8px 15px; text-align: left;">[−20 −40; −10 −50; −10 −50]</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">8</td>
            <td style="padding: 8px 15px; text-align: left;">[−54; 9] (columna)</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">9</td>
            <td style="padding: 8px 15px; text-align: left;">[0 0 35 −20; −16 8 −12 −8]</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">10</td>
            <td style="padding: 8px 15px; text-align: left;">[−16 8; 22 64; 24 48]</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">11</td>
            <td style="padding: 8px 15px; text-align: left;">[14 −10; 16 −31]</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">12</td>
            <td style="padding: 8px 15px; text-align: left;">[16 −40; 5 −42; −9 52; 17 46]</td>
        </tr>
    </table>
    <p><strong>Método:</strong> cofactores para cuando hay tres.</p>
    <ul>
        <li>Cofactor: <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">Cᵢⱼ = (−1)ⁱ⁺ʲ · Mᵢⱼ</code></li>
        <li>Determinante (expansión por la fila 1): <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">det(A) = a₁₁C₁₁ + a₁₂C₁₂ + a₁₃C₁₃</code></li>
        <li>Inversa: <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">A⁻¹ = (1/det A) · Cᵀ</code>, donde <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">C</code> es la matriz de cofactores y <code style="font-family: monospace; background-color: #F5E6D3; padding: 1px 5px; border-radius: 4px;">Cᵀ</code> su transpuesta.</li>
    </ul>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 13</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">A = [  3  −4  −1 ]
    [ −1   2   2 ]
    [ −3  −1   2 ]</pre>
    <h4 style="color: #5C2C16;">Matriz de cofactores</h4>
    <p><strong>Fila 1</strong></p>
    <ul>
        <li>C₁₁ = +|2 2; −1 2| = (2)(2) − (2)(−1) = 4 + 2 = <strong>6</strong></li>
        <li>C₁₂ = −|−1 2; −3 2| = −[(−1)(2) − (2)(−3)] = −(−2 + 6) = <strong>−4</strong></li>
        <li>C₁₃ = +|−1 2; −3 −1| = (−1)(−1) − (2)(−3) = 1 + 6 = <strong>7</strong></li>
    </ul>
    <p><strong>Fila 2</strong></p>
    <ul>
        <li>C₂₁ = −|−4 −1; −1 2| = −[(−4)(2) − (−1)(−1)] = −(−8 − 1) = <strong>9</strong></li>
        <li>C₂₂ = +|3 −1; −3 2| = (3)(2) − (−1)(−3) = 6 − 3 = <strong>3</strong></li>
        <li>C₂₃ = −|3 −4; −3 −1| = −[(3)(−1) − (−4)(−3)] = −(−3 − 12) = <strong>15</strong></li>
    </ul>
    <p><strong>Fila 3</strong></p>
    <ul>
        <li>C₃₁ = +|−4 −1; 2 2| = (−4)(2) − (−1)(2) = −8 + 2 = <strong>−6</strong></li>
        <li>C₃₂ = −|3 −1; −1 2| = −[(3)(2) − (−1)(−1)] = −(6 − 1) = <strong>−5</strong></li>
        <li>C₃₃ = +|3 −4; −1 2| = (3)(2) − (−4)(−1) = 6 − 4 = <strong>2</strong></li>
    </ul>
    <h4 style="color: #5C2C16;">Determinante</h4>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;">det(A) = 3(6) + (−4)(−4) + (−1)(7) = 18 + 16 − 7 = <strong>27</strong></p>
    <p>27 ≠ 0, así que <strong>sí hay matriz inversa</strong>.</p>
    <h4 style="color: #5C2C16;">Matriz de cofactores y su transpuesta</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">    [  6  −4   7 ]          [  6   9  −6 ]
C = [  9   3  15 ]    Cᵀ =  [ −4   3  −5 ]
    [ −6  −5   2 ]          [  7  15   2 ]</pre>
    <h4 style="color: #5C2C16;">Inversa</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">A⁻¹ = (1/27) · [  6   9  −6 ]
               [ −4   3  −5 ]
               [  7  15   2 ]</pre>
    <p>Simplificada:</p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">      [  2/9    1/3   −2/9  ]
A⁻¹ = [ −4/27   1/9   −5/27 ]
      [  7/27   5/9    2/27 ]</pre>
    <h4 style="color: #5C2C16;">Comprobación (A · A⁻¹ = I)</h4>
    <p>Usando A · Cᵀ, que debe dar 27 en la diagonal y 0 fuera de ella:</p>
    <ul>
        <li>Fila 1 · col 1: 3(6) + (−4)(−4) + (−1)(7) = 18 + 16 − 7 = <strong>27</strong></li>
        <li>Fila 1 · col 2: 3(9) + (−4)(3) + (−1)(15) = 27 − 12 − 15 = <strong>0</strong></li>
        <li>Fila 1 · col 3: 3(−6) + (−4)(−5) + (−1)(2) = −18 + 20 − 2 = <strong>0</strong></li>
        <li>Fila 2 · col 1: (−1)(6) + 2(−4) + 2(7) = −6 − 8 + 14 = <strong>0</strong></li>
        <li>Fila 2 · col 2: (−1)(9) + 2(3) + 2(15) = −9 + 6 + 30 = <strong>27</strong></li>
        <li>Fila 2 · col 3: (−1)(−6) + 2(−5) + 2(2) = 6 − 10 + 4 = <strong>0</strong></li>
        <li>Fila 3 · col 1: (−3)(6) + (−1)(−4) + 2(7) = −18 + 4 + 14 = <strong>0</strong></li>
        <li>Fila 3 · col 2: (−3)(9) + (−1)(3) + 2(15) = −27 − 3 + 30 = <strong>0</strong></li>
        <li>Fila 3 · col 3: (−3)(−6) + (−1)(−5) + 2(2) = 18 + 5 + 4 = <strong>27</strong></li>
    </ul>
    <p>Al dividir entre 27 se obtiene la matriz identidad, así que la inversa es correcta.</p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 14</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">A = [  3   0   2 ]
    [  4   5  −2 ]
    [ −1  −3  −4 ]</pre>
    <p><strong>Fila 1</strong></p>
    <ul>
        <li>C₁₁ = +|5 −2; −3 −4| = (5)(−4) − (−2)(−3) = −20 − 6 = <strong>−26</strong></li>
        <li>C₁₂ = −|4 −2; −1 −4| = −[(4)(−4) − (−2)(−1)] = −(−16 − 2) = <strong>18</strong></li>
        <li>C₁₃ = +|4 5; −1 −3| = (4)(−3) − (5)(−1) = −12 + 5 = <strong>−7</strong></li>
    </ul>
    <p><strong>Fila 2</strong></p>
    <ul>
        <li>C₂₁ = −|0 2; −3 −4| = −[(0)(−4) − (2)(−3)] = −(0 + 6) = <strong>−6</strong></li>
        <li>C₂₂ = +|3 2; −1 −4| = (3)(−4) − (2)(−1) = −12 + 2 = <strong>−10</strong></li>
        <li>C₂₃ = −|3 0; −1 −3| = −[(3)(−3) − (0)(−1)] = −(−9) = <strong>9</strong></li>
    </ul>
    <p><strong>Fila 3</strong></p>
    <ul>
        <li>C₃₁ = +|0 2; 5 −2| = (0)(−2) − (2)(5) = <strong>−10</strong></li>
        <li>C₃₂ = −|3 2; 4 −2| = −[(3)(−2) − (2)(4)] = −(−6 − 8) = <strong>14</strong></li>
        <li>C₃₃ = +|3 0; 4 5| = (3)(5) − (0)(4) = <strong>15</strong></li>
    </ul>
    <p><strong>Determinante:</strong> det(A) = 3(−26) + 0(18) + 2(−7) = −78 + 0 − 14 = <strong>−92</strong> ≠ 0, sí hay inversa.</p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">    [ −26   18   −7 ]          [ −26   −6  −10 ]
C = [  −6  −10    9 ]    Cᵀ =  [  18  −10   14 ]
    [ −10   14   15 ]          [  −7    9   15 ]</pre>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">A⁻¹ = (1/−92) · Cᵀ = (1/92) · [  26    6   10 ]
                              [ −18   10  −14 ]
                              [   7   −9  −15 ]</pre>
    <p>Simplificada:</p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">      [ 13/46   3/46    5/46  ]
A⁻¹ = [ −9/46   5/46   −7/46  ]
      [  7/92  −9/92  −15/92  ]</pre>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 15</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">A = [ −1   4  −4 ]
    [  0  −3   4 ]
    [  0   0   0 ]</pre>
    <p>Expando por la fila 3:</p>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;">det(A) = 0·C₃₁ + 0·C₃₂ + 0·C₃₃ = <strong>0</strong></p>
    <p>Como det(A) = 0, <strong>la matriz no tiene inversa</strong> (es singular).</p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 16</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">A = [  6  −5   1 ]
    [ −4   6  −3 ]
    [  2   6  −2 ]</pre>
    <p><strong>Fila 1</strong></p>
    <ul>
        <li>C₁₁ = +|6 −3; 6 −2| = (6)(−2) − (−3)(6) = −12 + 18 = <strong>6</strong></li>
        <li>C₁₂ = −|−4 −3; 2 −2| = −[(−4)(−2) − (−3)(2)] = −(8 + 6) = <strong>−14</strong></li>
        <li>C₁₃ = +|−4 6; 2 6| = (−4)(6) − (6)(2) = −24 − 12 = <strong>−36</strong></li>
    </ul>
    <p><strong>Fila 2</strong></p>
    <ul>
        <li>C₂₁ = −|−5 1; 6 −2| = −[(−5)(−2) − (1)(6)] = −(10 − 6) = <strong>−4</strong></li>
        <li>C₂₂ = +|6 1; 2 −2| = (6)(−2) − (1)(2) = −12 − 2 = <strong>−14</strong></li>
        <li>C₂₃ = −|6 −5; 2 6| = −[(6)(6) − (−5)(2)] = −(36 + 10) = <strong>−46</strong></li>
    </ul>
    <p><strong>Fila 3</strong></p>
    <ul>
        <li>C₃₁ = +|−5 1; 6 −3| = (−5)(−3) − (1)(6) = 15 − 6 = <strong>9</strong></li>
        <li>C₃₂ = −|6 1; −4 −3| = −[(6)(−3) − (1)(−4)] = −(−18 + 4) = <strong>14</strong></li>
        <li>C₃₃ = +|6 −5; −4 6| = (6)(6) − (−5)(−4) = 36 − 20 = <strong>16</strong></li>
    </ul>
    <p><strong>Determinante:</strong> det(A) = 6(6) + (−5)(−14) + 1(−36) = 36 + 70 − 36 = <strong>70</strong> ≠ 0</p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">    [   6  −14  −36 ]          [   6   −4    9 ]
C = [  −4  −14  −46 ]    Cᵀ =  [ −14  −14   14 ]
    [   9   14   16 ]          [ −36  −46   16 ]</pre>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">A⁻¹ = (1/70) · [   6   −4    9 ]
               [ −14  −14   14 ]
               [ −36  −46   16 ]</pre>
    <p>Simplificada:</p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">      [   3/35   −2/35   9/70 ]
A⁻¹ = [  −1/5    −1/5    1/5  ]
      [ −18/35  −23/35   8/35 ]</pre>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 17</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">A = [  1  −5  −5 ]
    [  7  −3  −1 ]
    [ −2  −6   0 ]</pre>
    <p><strong>Fila 1</strong></p>
    <ul>
        <li>C₁₁ = +|−3 −1; −6 0| = (−3)(0) − (−1)(−6) = 0 − 6 = <strong>−6</strong></li>
        <li>C₁₂ = −|7 −1; −2 0| = −[(7)(0) − (−1)(−2)] = −(0 − 2) = <strong>2</strong></li>
        <li>C₁₃ = +|7 −3; −2 −6| = (7)(−6) − (−3)(−2) = −42 − 6 = <strong>−48</strong></li>
    </ul>
    <p><strong>Fila 2</strong></p>
    <ul>
        <li>C₂₁ = −|−5 −5; −6 0| = −[(−5)(0) − (−5)(−6)] = −(0 − 30) = <strong>30</strong></li>
        <li>C₂₂ = +|1 −5; −2 0| = (1)(0) − (−5)(−2) = 0 − 10 = <strong>−10</strong></li>
        <li>C₂₃ = −|1 −5; −2 −6| = −[(1)(−6) − (−5)(−2)] = −(−6 − 10) = <strong>16</strong></li>
    </ul>
    <p><strong>Fila 3</strong></p>
    <ul>
        <li>C₃₁ = +|−5 −5; −3 −1| = (−5)(−1) − (−5)(−3) = 5 − 15 = <strong>−10</strong></li>
        <li>C₃₂ = −|1 −5; 7 −1| = −[(1)(−1) − (−5)(7)] = −(−1 + 35) = <strong>−34</strong></li>
        <li>C₃₃ = +|1 −5; 7 −3| = (1)(−3) − (−5)(7) = −3 + 35 = <strong>32</strong></li>
    </ul>
    <p><strong>Determinante:</strong> det(A) = 1(−6) + (−5)(2) + (−5)(−48) = −6 − 10 + 240 = <strong>224</strong> ≠ 0</p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">    [  −6    2  −48 ]          [  −6   30  −10 ]
C = [  30  −10   16 ]    Cᵀ =  [   2  −10  −34 ]
    [ −10  −34   32 ]          [ −48   16   32 ]</pre>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">A⁻¹ = (1/224) · [  −6   30  −10 ]
                [   2  −10  −34 ]
                [ −48   16   32 ]</pre>
    <p>Simplificada:</p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">      [ −3/112   15/112   −5/112 ]
A⁻¹ = [  1/112   −5/112  −17/112 ]
      [ −3/14     1/14     1/7   ]</pre>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 18</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">A = [ −5   1  −4 ]
    [ −3  −6  −4 ]
    [ −1  −1  −4 ]</pre>
    <p><strong>Fila 1</strong></p>
    <ul>
        <li>C₁₁ = +|−6 −4; −1 −4| = (−6)(−4) − (−4)(−1) = 24 − 4 = <strong>20</strong></li>
        <li>C₁₂ = −|−3 −4; −1 −4| = −[(−3)(−4) − (−4)(−1)] = −(12 − 4) = <strong>−8</strong></li>
        <li>C₁₃ = +|−3 −6; −1 −1| = (−3)(−1) − (−6)(−1) = 3 − 6 = <strong>−3</strong></li>
    </ul>
    <p><strong>Fila 2</strong></p>
    <ul>
        <li>C₂₁ = −|1 −4; −1 −4| = −[(1)(−4) − (−4)(−1)] = −(−4 − 4) = <strong>8</strong></li>
        <li>C₂₂ = +|−5 −4; −1 −4| = (−5)(−4) − (−4)(−1) = 20 − 4 = <strong>16</strong></li>
        <li>C₂₃ = −|−5 1; −1 −1| = −[(−5)(−1) − (1)(−1)] = −(5 + 1) = <strong>−6</strong></li>
    </ul>
    <p><strong>Fila 3</strong></p>
    <ul>
        <li>C₃₁ = +|1 −4; −6 −4| = (1)(−4) − (−4)(−6) = −4 − 24 = <strong>−28</strong></li>
        <li>C₃₂ = −|−5 −4; −3 −4| = −[(−5)(−4) − (−4)(−3)] = −(20 − 12) = <strong>−8</strong></li>
        <li>C₃₃ = +|−5 1; −3 −6| = (−5)(−6) − (1)(−3) = 30 + 3 = <strong>33</strong></li>
    </ul>
    <p><strong>Determinante:</strong> det(A) = (−5)(20) + (1)(−8) + (−4)(−3) = −100 − 8 + 12 = <strong>−96</strong> ≠ 0</p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">    [  20   −8   −3 ]          [  20    8  −28 ]
C = [   8   16   −6 ]    Cᵀ =  [  −8   16   −8 ]
    [ −28   −8   33 ]          [  −3   −6   33 ]</pre>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">A⁻¹ = (1/−96) · Cᵀ = (1/96) · [ −20   −8   28 ]
                              [   8  −16    8 ]
                              [   3    6  −33 ]</pre>
    <p>Simplificada:</p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">      [ −5/24   −1/12    7/24  ]
A⁻¹ = [  1/12   −1/6     1/12  ]
      [  1/32    1/16  −11/32  ]</pre>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 19</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">A = [ −1  −1  −3 ]
    [ −6  −6  −3 ]
    [  3   6  −2 ]</pre>
    <p><strong>Fila 1</strong></p>
    <ul>
        <li>C₁₁ = +|−6 −3; 6 −2| = (−6)(−2) − (−3)(6) = 12 + 18 = <strong>30</strong></li>
        <li>C₁₂ = −|−6 −3; 3 −2| = −[(−6)(−2) − (−3)(3)] = −(12 + 9) = <strong>−21</strong></li>
        <li>C₁₃ = +|−6 −6; 3 6| = (−6)(6) − (−6)(3) = −36 + 18 = <strong>−18</strong></li>
    </ul>
    <p><strong>Fila 2</strong></p>
    <ul>
        <li>C₂₁ = −|−1 −3; 6 −2| = −[(−1)(−2) − (−3)(6)] = −(2 + 18) = <strong>−20</strong></li>
        <li>C₂₂ = +|−1 −3; 3 −2| = (−1)(−2) − (−3)(3) = 2 + 9 = <strong>11</strong></li>
        <li>C₂₃ = −|−1 −1; 3 6| = −[(−1)(6) − (−1)(3)] = −(−6 + 3) = <strong>3</strong></li>
    </ul>
    <p><strong>Fila 3</strong></p>
    <ul>
        <li>C₃₁ = +|−1 −3; −6 −3| = (−1)(−3) − (−3)(−6) = 3 − 18 = <strong>−15</strong></li>
        <li>C₃₂ = −|−1 −3; −6 −3| = −[(−1)(−3) − (−3)(−6)] = −(3 − 18) = <strong>15</strong></li>
        <li>C₃₃ = +|−1 −1; −6 −6| = (−1)(−6) − (−1)(−6) = 6 − 6 = <strong>0</strong></li>
    </ul>
    <p><strong>Determinante:</strong> det(A) = (−1)(30) + (−1)(−21) + (−3)(−18) = −30 + 21 + 54 = <strong>45</strong> ≠ 0</p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">    [  30  −21  −18 ]          [  30  −20  −15 ]
C = [ −20   11    3 ]    Cᵀ =  [ −21   11   15 ]
    [ −15   15    0 ]          [ −18    3    0 ]</pre>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">A⁻¹ = (1/45) · [  30  −20  −15 ]
               [ −21   11   15 ]
               [ −18    3    0 ]</pre>
    <p>Simplificada:</p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">      [  2/3   −4/9   −1/3 ]
A⁻¹ = [ −7/15  11/45   1/3 ]
      [ −2/5    1/15    0  ]</pre>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 20</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">A = [ −2   2  −2 ]
    [  5  −2   1 ]
    [ −1   5   3 ]</pre>
    <p><strong>Fila 1</strong></p>
    <ul>
        <li>C₁₁ = +|−2 1; 5 3| = (−2)(3) − (1)(5) = −6 − 5 = <strong>−11</strong></li>
        <li>C₁₂ = −|5 1; −1 3| = −[(5)(3) − (1)(−1)] = −(15 + 1) = <strong>−16</strong></li>
        <li>C₁₃ = +|5 −2; −1 5| = (5)(5) − (−2)(−1) = 25 − 2 = <strong>23</strong></li>
    </ul>
    <p><strong>Fila 2</strong></p>
    <ul>
        <li>C₂₁ = −|2 −2; 5 3| = −[(2)(3) − (−2)(5)] = −(6 + 10) = <strong>−16</strong></li>
        <li>C₂₂ = +|−2 −2; −1 3| = (−2)(3) − (−2)(−1) = −6 − 2 = <strong>−8</strong></li>
        <li>C₂₃ = −|−2 2; −1 5| = −[(−2)(5) − (2)(−1)] = −(−10 + 2) = <strong>8</strong></li>
    </ul>
    <p><strong>Fila 3</strong></p>
    <ul>
        <li>C₃₁ = +|2 −2; −2 1| = (2)(1) − (−2)(−2) = 2 − 4 = <strong>−2</strong></li>
        <li>C₃₂ = −|−2 −2; 5 1| = −[(−2)(1) − (−2)(5)] = −(−2 + 10) = <strong>−8</strong></li>
        <li>C₃₃ = +|−2 2; 5 −2| = (−2)(−2) − (2)(5) = 4 − 10 = <strong>−6</strong></li>
    </ul>
    <p><strong>Determinante:</strong> det(A) = (−2)(−11) + (2)(−16) + (−2)(23) = 22 − 32 − 46 = <strong>−56</strong> ≠ 0</p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">    [ −11  −16   23 ]          [ −11  −16   −2 ]
C = [ −16   −8    8 ]    Cᵀ =  [ −16   −8   −8 ]
    [  −2   −8   −6 ]          [  23    8   −6 ]</pre>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">A⁻¹ = (1/−56) · Cᵀ = (1/56) · [  11   16    2 ]
                              [  16    8    8 ]
                              [ −23   −8    6 ]</pre>
    <p>Simplificada:</p>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">      [  11/56    2/7   1/28 ]
A⁻¹ = [   2/7     1/7   1/7  ]
      [ −23/56   −1/7   3/28 ]</pre>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Resumen de determinantes</h3>
    <table style="margin: 15px auto; border-collapse: collapse; text-align: center; font-family: monospace; font-size: 16px; background-color: #FAF0E6; border: 2px solid #8B4513;">
        <tr style="border-bottom: 1px solid #A0522D;">
            <th style="padding: 8px 15px; color: #5C2C16; text-align: center;">Ejercicio</th>
            <th style="padding: 8px 15px; color: #5C2C16; text-align: center;">det(A)</th>
            <th style="padding: 8px 15px; color: #5C2C16; text-align: center;">¿Tiene inversa?</th>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">14</td>
            <td style="padding: 8px 15px; text-align: center;">−92</td>
            <td style="padding: 8px 15px; text-align: center;">Sí</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">15</td>
            <td style="padding: 8px 15px; text-align: center;">0</td>
            <td style="padding: 8px 15px; text-align: center;">No (singular)</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">16</td>
            <td style="padding: 8px 15px; text-align: center;">70</td>
            <td style="padding: 8px 15px; text-align: center;">Sí</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">17</td>
            <td style="padding: 8px 15px; text-align: center;">224</td>
            <td style="padding: 8px 15px; text-align: center;">Sí</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">18</td>
            <td style="padding: 8px 15px; text-align: center;">−96</td>
            <td style="padding: 8px 15px; text-align: center;">Sí</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">19</td>
            <td style="padding: 8px 15px; text-align: center;">45</td>
            <td style="padding: 8px 15px; text-align: center;">Sí</td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">20</td>
            <td style="padding: 8px 15px; text-align: center;">−56</td>
            <td style="padding: 8px 15px; text-align: center;">Sí</td>
        </tr>
    </table>
`;