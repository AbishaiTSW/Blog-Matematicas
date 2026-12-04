const contenidoEntrada = `
    <h2 style="color: #5C2C16;">Determinantes de cofactores</h2>
    <p>Método: se elige la fila o columna con más ceros, se multiplica cada elemento por su signo (−1)^(i+j) y por su menor 4×4. Cada 4×4 se desarrolla de nuevo por cofactores hasta llegar a determinantes 3×3, que se resuelven con la regla de Sarrus.</p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Resumen</h3>
    <table style="margin: 15px auto; border-collapse: collapse; text-align: center; font-family: monospace; font-size: 16px; background-color: #FAF0E6; border: 2px solid #8B4513;">
        <tr style="border-bottom: 1px solid #A0522D;">
            <th style="padding: 8px 15px; color: #5C2C16; text-align: center;">Ejercicio</th>
            <th style="padding: 8px 15px; color: #5C2C16; text-align: center;">Método</th>
            <th style="padding: 8px 15px; color: #5C2C16; text-align: center;">Determinante</th>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">21</td>
            <td style="padding: 8px 15px; text-align: center;">Sarrus</td>
            <td style="padding: 8px 15px; text-align: center;"><strong>-543</strong></td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">22</td>
            <td style="padding: 8px 15px; text-align: center;">Sarrus</td>
            <td style="padding: 8px 15px; text-align: center;"><strong>10</strong></td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">23</td>
            <td style="padding: 8px 15px; text-align: center;">Sarrus</td>
            <td style="padding: 8px 15px; text-align: center;"><strong>-1385</strong></td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">24</td>
            <td style="padding: 8px 15px; text-align: center;">Sarrus</td>
            <td style="padding: 8px 15px; text-align: center;"><strong>-2781</strong></td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">25</td>
            <td style="padding: 8px 15px; text-align: center;">Sarrus</td>
            <td style="padding: 8px 15px; text-align: center;"><strong>1230</strong></td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">26</td>
            <td style="padding: 8px 15px; text-align: center;">Sarrus</td>
            <td style="padding: 8px 15px; text-align: center;"><strong>77</strong></td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">27</td>
            <td style="padding: 8px 15px; text-align: center;">Sarrus</td>
            <td style="padding: 8px 15px; text-align: center;"><strong>753</strong></td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">28</td>
            <td style="padding: 8px 15px; text-align: center;">Sarrus</td>
            <td style="padding: 8px 15px; text-align: center;"><strong>984</strong></td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">29</td>
            <td style="padding: 8px 15px; text-align: center;">Cofactores</td>
            <td style="padding: 8px 15px; text-align: center;"><strong>12060</strong></td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">30</td>
            <td style="padding: 8px 15px; text-align: center;">Cofactores</td>
            <td style="padding: 8px 15px; text-align: center;"><strong>-51591</strong></td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">31</td>
            <td style="padding: 8px 15px; text-align: center;">Cofactores</td>
            <td style="padding: 8px 15px; text-align: center;"><strong>-5263</strong></td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">32</td>
            <td style="padding: 8px 15px; text-align: center;">Cofactores</td>
            <td style="padding: 8px 15px; text-align: center;"><strong>162932</strong></td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">33</td>
            <td style="padding: 8px 15px; text-align: center;">Cofactores</td>
            <td style="padding: 8px 15px; text-align: center;"><strong>78822</strong></td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">34</td>
            <td style="padding: 8px 15px; text-align: center;">Cofactores</td>
            <td style="padding: 8px 15px; text-align: center;"><strong>23082</strong></td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">35</td>
            <td style="padding: 8px 15px; text-align: center;">Cofactores</td>
            <td style="padding: 8px 15px; text-align: center;"><strong>93135</strong></td>
        </tr>
        <tr>
            <td style="padding: 8px 15px; text-align: center;">36</td>
            <td style="padding: 8px 15px; text-align: center;">Cofactores</td>
            <td style="padding: 8px 15px; text-align: center;"><strong>21708</strong></td>
        </tr>
    </table>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 21</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -6   0  -3 ]
[  3   4  -8 ]
[ 10   7  11 ]</pre>
    <p>Diagonales que bajan (suman):</p>
    <ul>
        <li>(-6)(4)(11) = -264</li>
        <li>(0)(-8)(10) = 0</li>
        <li>(-3)(3)(7) = -63</li>
    </ul>
    <p>Suma = -327</p>
    <p>Diagonales que suben (restan):</p>
    <ul>
        <li>(-3)(4)(10) = -120</li>
        <li>(-6)(-8)(7) = 336</li>
        <li>(0)(3)(11) = 0</li>
    </ul>
    <p>Suma = 216</p>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;">det(A) = -327 − (216) = <strong>-543</strong></p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 22</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ 10  -5   0 ]
[  7  -2  -1 ]
[  5  -3   1 ]</pre>
    <p>Diagonales que bajan (suman):</p>
    <ul>
        <li>(10)(-2)(1) = -20</li>
        <li>(-5)(-1)(5) = 25</li>
        <li>(0)(7)(-3) = 0</li>
    </ul>
    <p>Suma = 5</p>
    <p>Diagonales que suben (restan):</p>
    <ul>
        <li>(0)(-2)(5) = 0</li>
        <li>(10)(-1)(-3) = 30</li>
        <li>(-5)(7)(1) = -35</li>
    </ul>
    <p>Suma = -5</p>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;">det(A) = 5 − (-5) = <strong>10</strong></p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 23</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -9  11   5 ]
[  9  10   0 ]
[ -2   9  10 ]</pre>
    <p>Diagonales que bajan (suman):</p>
    <ul>
        <li>(-9)(10)(10) = -900</li>
        <li>(11)(0)(-2) = 0</li>
        <li>(5)(9)(9) = 405</li>
    </ul>
    <p>Suma = -495</p>
    <p>Diagonales que suben (restan):</p>
    <ul>
        <li>(5)(10)(-2) = -100</li>
        <li>(-9)(0)(9) = 0</li>
        <li>(11)(9)(10) = 990</li>
    </ul>
    <p>Suma = 890</p>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;">det(A) = -495 − (890) = <strong>-1385</strong></p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 24</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   5   -7   12 ]
[ -11   -5    7 ]
[   1   10   11 ]</pre>
    <p>Diagonales que bajan (suman):</p>
    <ul>
        <li>(5)(-5)(11) = -275</li>
        <li>(-7)(7)(1) = -49</li>
        <li>(12)(-11)(10) = -1320</li>
    </ul>
    <p>Suma = -1644</p>
    <p>Diagonales que suben (restan):</p>
    <ul>
        <li>(12)(-5)(1) = -60</li>
        <li>(5)(7)(10) = 350</li>
        <li>(-7)(-11)(11) = 847</li>
    </ul>
    <p>Suma = 1137</p>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;">det(A) = -1644 − (1137) = <strong>-2781</strong></p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 25</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -8   5  11 ]
[  2   1  10 ]
[  2  12   4 ]</pre>
    <p>Diagonales que bajan (suman):</p>
    <ul>
        <li>(-8)(1)(4) = -32</li>
        <li>(5)(10)(2) = 100</li>
        <li>(11)(2)(12) = 264</li>
    </ul>
    <p>Suma = 332</p>
    <p>Diagonales que suben (restan):</p>
    <ul>
        <li>(11)(1)(2) = 22</li>
        <li>(-8)(10)(12) = -960</li>
        <li>(5)(2)(4) = 40</li>
    </ul>
    <p>Suma = -898</p>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;">det(A) = 332 − (-898) = <strong>1230</strong></p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 26</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -7   8   2 ]
[  1  -3   2 ]
[  0   4   1 ]</pre>
    <p>Diagonales que bajan (suman):</p>
    <ul>
        <li>(-7)(-3)(1) = 21</li>
        <li>(8)(2)(0) = 0</li>
        <li>(2)(1)(4) = 8</li>
    </ul>
    <p>Suma = 29</p>
    <p>Diagonales que suben (restan):</p>
    <ul>
        <li>(2)(-3)(0) = 0</li>
        <li>(-7)(2)(4) = -56</li>
        <li>(8)(1)(1) = 8</li>
    </ul>
    <p>Suma = -48</p>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;">det(A) = 29 − (-48) = <strong>77</strong></p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 27</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -6   -4  -11 ]
[   3   -9    6 ]
[ -12    1  -11 ]</pre>
    <p>Diagonales que bajan (suman):</p>
    <ul>
        <li>(-6)(-9)(-11) = -594</li>
        <li>(-4)(6)(-12) = 288</li>
        <li>(-11)(3)(1) = -33</li>
    </ul>
    <p>Suma = -339</p>
    <p>Diagonales que suben (restan):</p>
    <ul>
        <li>(-11)(-9)(-12) = -1188</li>
        <li>(-6)(6)(1) = -36</li>
        <li>(-4)(3)(-11) = 132</li>
    </ul>
    <p>Suma = -1092</p>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;">det(A) = -339 − (-1092) = <strong>753</strong></p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 28</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  0  12   3 ]
[  6   6  -4 ]
[ -7  -3  -8 ]</pre>
    <p>Diagonales que bajan (suman):</p>
    <ul>
        <li>(0)(6)(-8) = 0</li>
        <li>(12)(-4)(-7) = 336</li>
        <li>(3)(6)(-3) = -54</li>
    </ul>
    <p>Suma = 282</p>
    <p>Diagonales que suben (restan):</p>
    <ul>
        <li>(3)(6)(-7) = -126</li>
        <li>(0)(-4)(-3) = 0</li>
        <li>(12)(6)(-8) = -576</li>
    </ul>
    <p>Suma = -702</p>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;">det(A) = 282 − (-702) = <strong>984</strong></p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 29</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -6    1    5    8   -7 ]
[   3    9    9   -3   -6 ]
[   6    5    0  -10   -5 ]
[   4    0   -1   -3   -7 ]
[   9   10    2  -10   -4 ]</pre>
    <p>Elijo la <strong>columna 2</strong> (1, 9, 5, 0, 10) por tener más ceros.</p>
    <p>Signos de la columna: − + − + −</p>
    <p>det(A) = − (1)·M12 + (9)·M22 − (5)·M32 + (0)·M42 − (10)·M52</p>
    <h4 style="color: #5C2C16;">Menor M12 (elemento 1)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   3    9   -3   -6 ]
[   6    0  -10   -5 ]
[   4   -1   -3   -7 ]
[   9    2  -10   -4 ]</pre>
    <p>Desarrollo por la <strong>fila 2</strong>. Signos: − + − +</p>
    <ul>
        <li>Elemento a21 = 6, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   9   -3   -6 ]
[  -1   -3   -7 ]
[   2  -10   -4 ]</pre>
    <p>Sarrus: (9)(-3)(-4) + (-3)(-7)(2) + (-6)(-1)(-10) = 108 + 42 − 60 = 90; (-6)(-3)(2) + (9)(-7)(-10) + (-3)(-1)(-4) = 36 + 630 − 12 = 654 → <strong>M = -564</strong></p>
    <ul>
        <li>Elemento a23 = -10, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  3   9  -6 ]
[  4  -1  -7 ]
[  9   2  -4 ]</pre>
    <p>Sarrus: (3)(-1)(-4) + (9)(-7)(9) + (-6)(4)(2) = 12 − 567 − 48 = -603; (-6)(-1)(9) + (3)(-7)(2) + (9)(4)(-4) = 54 − 42 − 144 = -132 → <strong>M = -471</strong></p>
    <ul>
        <li>Elemento a24 = -5, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   3    9   -3 ]
[   4   -1   -3 ]
[   9    2  -10 ]</pre>
    <p>Sarrus: (3)(-1)(-10) + (9)(-3)(9) + (-3)(4)(2) = 30 − 243 − 24 = -237; (-3)(-1)(9) + (3)(-3)(2) + (9)(4)(-10) = 27 − 18 − 360 = -351 → <strong>M = 114</strong></p>
    <p>det = −(6)(-564) + 0 −(-10)(-471) +(-5)(114) = <strong>-1896</strong></p>
    <p><strong>M12 = -1896</strong></p>
    <h4 style="color: #5C2C16;">Menor M22 (elemento 9)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -6    5    8   -7 ]
[   6    0  -10   -5 ]
[   4   -1   -3   -7 ]
[   9    2  -10   -4 ]</pre>
    <p>Desarrollo por la <strong>fila 2</strong>. Signos: − + − +</p>
    <ul>
        <li>Elemento a21 = 6, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   5    8   -7 ]
[  -1   -3   -7 ]
[   2  -10   -4 ]</pre>
    <p>Sarrus: (5)(-3)(-4) + (8)(-7)(2) + (-7)(-1)(-10) = 60 − 112 − 70 = -122; (-7)(-3)(2) + (5)(-7)(-10) + (8)(-1)(-4) = 42 + 350 + 32 = 424 → <strong>M = -546</strong></p>
    <ul>
        <li>Elemento a23 = -10, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -6   5  -7 ]
[  4  -1  -7 ]
[  9   2  -4 ]</pre>
    <p>Sarrus: (-6)(-1)(-4) + (5)(-7)(9) + (-7)(4)(2) = -24 − 315 − 56 = -395; (-7)(-1)(9) + (-6)(-7)(2) + (5)(4)(-4) = 63 + 84 − 80 = 67 → <strong>M = -462</strong></p>
    <ul>
        <li>Elemento a24 = -5, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -6    5    8 ]
[   4   -1   -3 ]
[   9    2  -10 ]</pre>
    <p>Sarrus: (-6)(-1)(-10) + (5)(-3)(9) + (8)(4)(2) = -60 − 135 + 64 = -131; (8)(-1)(9) + (-6)(-3)(2) + (5)(4)(-10) = -72 + 36 − 200 = -236 → <strong>M = 105</strong></p>
    <p>det = −(6)(-546) + 0 −(-10)(-462) +(-5)(105) = <strong>-1869</strong></p>
    <p><strong>M22 = -1869</strong></p>
    <h4 style="color: #5C2C16;">Menor M32 (elemento 5)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -6    5    8   -7 ]
[   3    9   -3   -6 ]
[   4   -1   -3   -7 ]
[   9    2  -10   -4 ]</pre>
    <p>Desarrollo por la <strong>fila 1</strong>. Signos: + − + −</p>
    <ul>
        <li>Elemento a11 = -6, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   9   -3   -6 ]
[  -1   -3   -7 ]
[   2  -10   -4 ]</pre>
    <p>Sarrus: (9)(-3)(-4) + (-3)(-7)(2) + (-6)(-1)(-10) = 108 + 42 − 60 = 90; (-6)(-3)(2) + (9)(-7)(-10) + (-3)(-1)(-4) = 36 + 630 − 12 = 654 → <strong>M = -564</strong></p>
    <ul>
        <li>Elemento a12 = 5, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   3   -3   -6 ]
[   4   -3   -7 ]
[   9  -10   -4 ]</pre>
    <p>Sarrus: (3)(-3)(-4) + (-3)(-7)(9) + (-6)(4)(-10) = 36 + 189 + 240 = 465; (-6)(-3)(9) + (3)(-7)(-10) + (-3)(4)(-4) = 162 + 210 + 48 = 420 → <strong>M = 45</strong></p>
    <ul>
        <li>Elemento a13 = 8, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  3   9  -6 ]
[  4  -1  -7 ]
[  9   2  -4 ]</pre>
    <p>Sarrus: (3)(-1)(-4) + (9)(-7)(9) + (-6)(4)(2) = 12 − 567 − 48 = -603; (-6)(-1)(9) + (3)(-7)(2) + (9)(4)(-4) = 54 − 42 − 144 = -132 → <strong>M = -471</strong></p>
    <ul>
        <li>Elemento a14 = -7, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   3    9   -3 ]
[   4   -1   -3 ]
[   9    2  -10 ]</pre>
    <p>Sarrus: (3)(-1)(-10) + (9)(-3)(9) + (-3)(4)(2) = 30 − 243 − 24 = -237; (-3)(-1)(9) + (3)(-3)(2) + (9)(4)(-10) = 27 − 18 − 360 = -351 → <strong>M = 114</strong></p>
    <p>det = +(-6)(-564) −(5)(45) +(8)(-471) −(-7)(114) = <strong>189</strong></p>
    <p><strong>M32 = 189</strong></p>
    <h4 style="color: #5C2C16;">Menor M42 (elemento 0)</h4>
    <p>El elemento es 0, el término vale 0 y no hace falta calcular el menor.</p>
    <h4 style="color: #5C2C16;">Menor M52 (elemento 10)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -6    5    8   -7 ]
[   3    9   -3   -6 ]
[   6    0  -10   -5 ]
[   4   -1   -3   -7 ]</pre>
    <p>Desarrollo por la <strong>columna 2</strong>. Signos: − + − +</p>
    <ul>
        <li>Elemento a12 = 5, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   3   -3   -6 ]
[   6  -10   -5 ]
[   4   -3   -7 ]</pre>
    <p>Sarrus: (3)(-10)(-7) + (-3)(-5)(4) + (-6)(6)(-3) = 210 + 60 + 108 = 378; (-6)(-10)(4) + (3)(-5)(-3) + (-3)(6)(-7) = 240 + 45 + 126 = 411 → <strong>M = -33</strong></p>
    <ul>
        <li>Elemento a22 = 9, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -6    8   -7 ]
[   6  -10   -5 ]
[   4   -3   -7 ]</pre>
    <p>Sarrus: (-6)(-10)(-7) + (8)(-5)(4) + (-7)(6)(-3) = -420 − 160 + 126 = -454; (-7)(-10)(4) + (-6)(-5)(-3) + (8)(6)(-7) = 280 − 90 − 336 = -146 → <strong>M = -308</strong></p>
    <ul>
        <li>Elemento a42 = -1, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -6    8   -7 ]
[   3   -3   -6 ]
[   6  -10   -5 ]</pre>
    <p>Sarrus: (-6)(-3)(-5) + (8)(-6)(6) + (-7)(3)(-10) = -90 − 288 + 210 = -168; (-7)(-3)(6) + (-6)(-6)(-10) + (8)(3)(-5) = 126 − 360 − 120 = -354 → <strong>M = 186</strong></p>
    <p>det = −(5)(-33) +(9)(-308) + 0 +(-1)(186) = <strong>-2793</strong></p>
    <p><strong>M52 = -2793</strong></p>
    <h4 style="color: #5C2C16;">Resultado</h4>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;">det(A) = −(1)(-1896) +(9)(-1869) −(5)(189) + 0 −(10)(-2793) = <strong>12060</strong></p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 30</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -8   -9    9    0    0 ]
[   4   -9    4   -1    7 ]
[   4   -7   -3    7   -1 ]
[   2    9    5    7   -4 ]
[  -9  -10    5   -3    4 ]</pre>
    <p>Elijo la <strong>fila 1</strong> (-8, -9, 9, 0, 0) por tener más ceros.</p>
    <p>Signos de la fila: + − + − +</p>
    <p>det(A) = + (-8)·M11 − (-9)·M12 + (9)·M13 − (0)·M14 + (0)·M15</p>
    <h4 style="color: #5C2C16;">Menor M11 (elemento -8)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -9    4   -1    7 ]
[  -7   -3    7   -1 ]
[   9    5    7   -4 ]
[ -10    5   -3    4 ]</pre>
    <p>Desarrollo por la <strong>fila 1</strong>. Signos: + − + −</p>
    <ul>
        <li>Elemento a11 = -9, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -3   7  -1 ]
[  5   7  -4 ]
[  5  -3   4 ]</pre>
    <p>Sarrus: (-3)(7)(4) + (7)(-4)(5) + (-1)(5)(-3) = -84 − 140 + 15 = -209; (-1)(7)(5) + (-3)(-4)(-3) + (7)(5)(4) = -35 − 36 + 140 = 69 → <strong>M = -278</strong></p>
    <ul>
        <li>Elemento a12 = 4, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -7    7   -1 ]
[   9    7   -4 ]
[ -10   -3    4 ]</pre>
    <p>Sarrus: (-7)(7)(4) + (7)(-4)(-10) + (-1)(9)(-3) = -196 + 280 + 27 = 111; (-1)(7)(-10) + (-7)(-4)(-3) + (7)(9)(4) = 70 − 84 + 252 = 238 → <strong>M = -127</strong></p>
    <ul>
        <li>Elemento a13 = -1, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -7   -3   -1 ]
[   9    5   -4 ]
[ -10    5    4 ]</pre>
    <p>Sarrus: (-7)(5)(4) + (-3)(-4)(-10) + (-1)(9)(5) = -140 − 120 − 45 = -305; (-1)(5)(-10) + (-7)(-4)(5) + (-3)(9)(4) = 50 + 140 − 108 = 82 → <strong>M = -387</strong></p>
    <ul>
        <li>Elemento a14 = 7, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -7   -3    7 ]
[   9    5    7 ]
[ -10    5   -3 ]</pre>
    <p>Sarrus: (-7)(5)(-3) + (-3)(7)(-10) + (7)(9)(5) = 105 + 210 + 315 = 630; (7)(5)(-10) + (-7)(7)(5) + (-3)(9)(-3) = -350 − 245 + 81 = -514 → <strong>M = 1144</strong></p>
    <p>det = +(-9)(-278) −(4)(-127) +(-1)(-387) −(7)(1144) = <strong>-4611</strong></p>
    <p><strong>M11 = -4611</strong></p>
    <h4 style="color: #5C2C16;">Menor M12 (elemento -9)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  4   4  -1   7 ]
[  4  -3   7  -1 ]
[  2   5   7  -4 ]
[ -9   5  -3   4 ]</pre>
    <p>Desarrollo por la <strong>fila 1</strong>. Signos: + − + −</p>
    <ul>
        <li>Elemento a11 = 4, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -3   7  -1 ]
[  5   7  -4 ]
[  5  -3   4 ]</pre>
    <p>Sarrus: (-3)(7)(4) + (7)(-4)(5) + (-1)(5)(-3) = -84 − 140 + 15 = -209; (-1)(7)(5) + (-3)(-4)(-3) + (7)(5)(4) = -35 − 36 + 140 = 69 → <strong>M = -278</strong></p>
    <ul>
        <li>Elemento a12 = 4, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  4   7  -1 ]
[  2   7  -4 ]
[ -9  -3   4 ]</pre>
    <p>Sarrus: (4)(7)(4) + (7)(-4)(-9) + (-1)(2)(-3) = 112 + 252 + 6 = 370; (-1)(7)(-9) + (4)(-4)(-3) + (7)(2)(4) = 63 + 48 + 56 = 167 → <strong>M = 203</strong></p>
    <ul>
        <li>Elemento a13 = -1, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  4  -3  -1 ]
[  2   5  -4 ]
[ -9   5   4 ]</pre>
    <p>Sarrus: (4)(5)(4) + (-3)(-4)(-9) + (-1)(2)(5) = 80 − 108 − 10 = -38; (-1)(5)(-9) + (4)(-4)(5) + (-3)(2)(4) = 45 − 80 − 24 = -59 → <strong>M = 21</strong></p>
    <ul>
        <li>Elemento a14 = 7, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  4  -3   7 ]
[  2   5   7 ]
[ -9   5  -3 ]</pre>
    <p>Sarrus: (4)(5)(-3) + (-3)(7)(-9) + (7)(2)(5) = -60 + 189 + 70 = 199; (7)(5)(-9) + (4)(7)(5) + (-3)(2)(-3) = -315 + 140 + 18 = -157 → <strong>M = 356</strong></p>
    <p>det = +(4)(-278) −(4)(203) +(-1)(21) −(7)(356) = <strong>-4437</strong></p>
    <p><strong>M12 = -4437</strong></p>
    <h4 style="color: #5C2C16;">Menor M13 (elemento 9)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   4   -9   -1    7 ]
[   4   -7    7   -1 ]
[   2    9    7   -4 ]
[  -9  -10   -3    4 ]</pre>
    <p>Desarrollo por la <strong>fila 1</strong>. Signos: + − + −</p>
    <ul>
        <li>Elemento a11 = 4, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -7    7   -1 ]
[   9    7   -4 ]
[ -10   -3    4 ]</pre>
    <p>Sarrus: (-7)(7)(4) + (7)(-4)(-10) + (-1)(9)(-3) = -196 + 280 + 27 = 111; (-1)(7)(-10) + (-7)(-4)(-3) + (7)(9)(4) = 70 − 84 + 252 = 238 → <strong>M = -127</strong></p>
    <ul>
        <li>Elemento a12 = -9, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  4   7  -1 ]
[  2   7  -4 ]
[ -9  -3   4 ]</pre>
    <p>Sarrus: (4)(7)(4) + (7)(-4)(-9) + (-1)(2)(-3) = 112 + 252 + 6 = 370; (-1)(7)(-9) + (4)(-4)(-3) + (7)(2)(4) = 63 + 48 + 56 = 167 → <strong>M = 203</strong></p>
    <ul>
        <li>Elemento a13 = -1, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   4   -7   -1 ]
[   2    9   -4 ]
[  -9  -10    4 ]</pre>
    <p>Sarrus: (4)(9)(4) + (-7)(-4)(-9) + (-1)(2)(-10) = 144 − 252 + 20 = -88; (-1)(9)(-9) + (4)(-4)(-10) + (-7)(2)(4) = 81 + 160 − 56 = 185 → <strong>M = -273</strong></p>
    <ul>
        <li>Elemento a14 = 7, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   4   -7    7 ]
[   2    9    7 ]
[  -9  -10   -3 ]</pre>
    <p>Sarrus: (4)(9)(-3) + (-7)(7)(-9) + (7)(2)(-10) = -108 + 441 − 140 = 193; (7)(9)(-9) + (4)(7)(-10) + (-7)(2)(-3) = -567 − 280 + 42 = -805 → <strong>M = 998</strong></p>
    <p>det = +(4)(-127) −(-9)(203) +(-1)(-273) −(7)(998) = <strong>-5394</strong></p>
    <p><strong>M13 = -5394</strong></p>
    <h4 style="color: #5C2C16;">Menor M14 (elemento 0)</h4>
    <p>El elemento es 0, el término vale 0 y no hace falta calcular el menor.</p>
    <h4 style="color: #5C2C16;">Menor M15 (elemento 0)</h4>
    <p>El elemento es 0, el término vale 0 y no hace falta calcular el menor.</p>
    <h4 style="color: #5C2C16;">Resultado</h4>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;">det(A) = +(-8)(-4611) −(-9)(-4437) +(9)(-5394) 0 0 = <strong>-51591</strong></p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 31</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   3    2    7   -8  -10 ]
[  -1    6    6    0   -2 ]
[  -1    5    2   -9    2 ]
[   0    3    5    2   -7 ]
[  -2    8    0    9   10 ]</pre>
    <p>Elijo la <strong>columna 1</strong> (3, -1, -1, 0, -2) por tener más ceros.</p>
    <p>Signos de la columna: + − + − +</p>
    <p>det(A) = + (3)·M11 − (-1)·M21 + (-1)·M31 − (0)·M41 + (-2)·M51</p>
    <h4 style="color: #5C2C16;">Menor M11 (elemento 3)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  6   6   0  -2 ]
[  5   2  -9   2 ]
[  3   5   2  -7 ]
[  8   0   9  10 ]</pre>
    <p>Desarrollo por la <strong>fila 1</strong>. Signos: + − + −</p>
    <ul>
        <li>Elemento a11 = 6, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2  -9   2 ]
[  5   2  -7 ]
[  0   9  10 ]</pre>
    <p>Sarrus: (2)(2)(10) + (-9)(-7)(0) + (2)(5)(9) = 40 + 0 + 90 = 130; (2)(2)(0) + (2)(-7)(9) + (-9)(5)(10) = 0 − 126 − 450 = -576 → <strong>M = 706</strong></p>
    <ul>
        <li>Elemento a12 = 6, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  5  -9   2 ]
[  3   2  -7 ]
[  8   9  10 ]</pre>
    <p>Sarrus: (5)(2)(10) + (-9)(-7)(8) + (2)(3)(9) = 100 + 504 + 54 = 658; (2)(2)(8) + (5)(-7)(9) + (-9)(3)(10) = 32 − 315 − 270 = -553 → <strong>M = 1211</strong></p>
    <ul>
        <li>Elemento a14 = -2, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  5   2  -9 ]
[  3   5   2 ]
[  8   0   9 ]</pre>
    <p>Sarrus: (5)(5)(9) + (2)(2)(8) + (-9)(3)(0) = 225 + 32 + 0 = 257; (-9)(5)(8) + (5)(2)(0) + (2)(3)(9) = -360 + 0 + 54 = -306 → <strong>M = 563</strong></p>
    <p>det = +(6)(706) −(6)(1211) + 0 −(-2)(563) = <strong>-1904</strong></p>
    <p><strong>M11 = -1904</strong></p>
    <h4 style="color: #5C2C16;">Menor M21 (elemento -1)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   2    7   -8  -10 ]
[   5    2   -9    2 ]
[   3    5    2   -7 ]
[   8    0    9   10 ]</pre>
    <p>Desarrollo por la <strong>columna 2</strong>. Signos: − + − +</p>
    <ul>
        <li>Elemento a12 = 7, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  5  -9   2 ]
[  3   2  -7 ]
[  8   9  10 ]</pre>
    <p>Sarrus: (5)(2)(10) + (-9)(-7)(8) + (2)(3)(9) = 100 + 504 + 54 = 658; (2)(2)(8) + (5)(-7)(9) + (-9)(3)(10) = 32 − 315 − 270 = -553 → <strong>M = 1211</strong></p>
    <ul>
        <li>Elemento a22 = 2, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   2   -8  -10 ]
[   3    2   -7 ]
[   8    9   10 ]</pre>
    <p>Sarrus: (2)(2)(10) + (-8)(-7)(8) + (-10)(3)(9) = 40 + 448 − 270 = 218; (-10)(2)(8) + (2)(-7)(9) + (-8)(3)(10) = -160 − 126 − 240 = -526 → <strong>M = 744</strong></p>
    <ul>
        <li>Elemento a32 = 5, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   2   -8  -10 ]
[   5   -9    2 ]
[   8    9   10 ]</pre>
    <p>Sarrus: (2)(-9)(10) + (-8)(2)(8) + (-10)(5)(9) = -180 − 128 − 450 = -758; (-10)(-9)(8) + (2)(2)(9) + (-8)(5)(10) = 720 + 36 − 400 = 356 → <strong>M = -1114</strong></p>
    <p>det = −(7)(1211) +(2)(744) −(5)(-1114) + 0 = <strong>-1419</strong></p>
    <p><strong>M21 = -1419</strong></p>
    <h4 style="color: #5C2C16;">Menor M31 (elemento -1)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   2    7   -8  -10 ]
[   6    6    0   -2 ]
[   3    5    2   -7 ]
[   8    0    9   10 ]</pre>
    <p>Desarrollo por la <strong>fila 2</strong>. Signos: − + − +</p>
    <ul>
        <li>Elemento a21 = 6, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   7   -8  -10 ]
[   5    2   -7 ]
[   0    9   10 ]</pre>
    <p>Sarrus: (7)(2)(10) + (-8)(-7)(0) + (-10)(5)(9) = 140 + 0 − 450 = -310; (-10)(2)(0) + (7)(-7)(9) + (-8)(5)(10) = 0 − 441 − 400 = -841 → <strong>M = 531</strong></p>
    <ul>
        <li>Elemento a22 = 6, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   2   -8  -10 ]
[   3    2   -7 ]
[   8    9   10 ]</pre>
    <p>Sarrus: (2)(2)(10) + (-8)(-7)(8) + (-10)(3)(9) = 40 + 448 − 270 = 218; (-10)(2)(8) + (2)(-7)(9) + (-8)(3)(10) = -160 − 126 − 240 = -526 → <strong>M = 744</strong></p>
    <ul>
        <li>Elemento a24 = -2, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2   7  -8 ]
[  3   5   2 ]
[  8   0   9 ]</pre>
    <p>Sarrus: (2)(5)(9) + (7)(2)(8) + (-8)(3)(0) = 90 + 112 + 0 = 202; (-8)(5)(8) + (2)(2)(0) + (7)(3)(9) = -320 + 0 + 189 = -131 → <strong>M = 333</strong></p>
    <p>det = −(6)(531) +(6)(744) + 0 +(-2)(333) = <strong>612</strong></p>
    <p><strong>M31 = 612</strong></p>
    <h4 style="color: #5C2C16;">Menor M41 (elemento 0)</h4>
    <p>El elemento es 0, el término vale 0 y no hace falta calcular el menor.</p>
    <h4 style="color: #5C2C16;">Menor M51 (elemento -2)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   2    7   -8  -10 ]
[   6    6    0   -2 ]
[   5    2   -9    2 ]
[   3    5    2   -7 ]</pre>
    <p>Desarrollo por la <strong>fila 2</strong>. Signos: − + − +</p>
    <ul>
        <li>Elemento a21 = 6, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   7   -8  -10 ]
[   2   -9    2 ]
[   5    2   -7 ]</pre>
    <p>Sarrus: (7)(-9)(-7) + (-8)(2)(5) + (-10)(2)(2) = 441 − 80 − 40 = 321; (-10)(-9)(5) + (7)(2)(2) + (-8)(2)(-7) = 450 + 28 + 112 = 590 → <strong>M = -269</strong></p>
    <ul>
        <li>Elemento a22 = 6, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   2   -8  -10 ]
[   5   -9    2 ]
[   3    2   -7 ]</pre>
    <p>Sarrus: (2)(-9)(-7) + (-8)(2)(3) + (-10)(5)(2) = 126 − 48 − 100 = -22; (-10)(-9)(3) + (2)(2)(2) + (-8)(5)(-7) = 270 + 8 + 280 = 558 → <strong>M = -580</strong></p>
    <ul>
        <li>Elemento a24 = -2, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2   7  -8 ]
[  5   2  -9 ]
[  3   5   2 ]</pre>
    <p>Sarrus: (2)(2)(2) + (7)(-9)(3) + (-8)(5)(5) = 8 − 189 − 200 = -381; (-8)(2)(3) + (2)(-9)(5) + (7)(5)(2) = -48 − 90 + 70 = -68 → <strong>M = -313</strong></p>
    <p>det = −(6)(-269) +(6)(-580) + 0 +(-2)(-313) = <strong>-1240</strong></p>
    <p><strong>M51 = -1240</strong></p>
    <h4 style="color: #5C2C16;">Resultado</h4>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;">det(A) = +(3)(-1904) −(-1)(-1419) +(-1)(612) + 0 +(-2)(-1240) = <strong>-5263</strong></p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 32</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -1   -8   -4    6   -4 ]
[  -1   -8    1  -10    9 ]
[   6   -7    7    8    9 ]
[  -9    7   10    8    8 ]
[  -5    6    9    0    3 ]</pre>
    <p>Elijo la <strong>columna 4</strong> (6, -10, 8, 8, 0) por tener más ceros.</p>
    <p>Signos de la columna: − + − + −</p>
    <p>det(A) = − (6)·M14 + (-10)·M24 − (8)·M34 + (8)·M44 − (0)·M54</p>
    <h4 style="color: #5C2C16;">Menor M14 (elemento 6)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -1  -8   1   9 ]
[  6  -7   7   9 ]
[ -9   7  10   8 ]
[ -5   6   9   3 ]</pre>
    <p>Desarrollo por la <strong>fila 1</strong>. Signos: + − + −</p>
    <ul>
        <li>Elemento a11 = -1, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -7   7   9 ]
[  7  10   8 ]
[  6   9   3 ]</pre>
    <p>Sarrus: (-7)(10)(3) + (7)(8)(6) + (9)(7)(9) = -210 + 336 + 567 = 693; (9)(10)(6) + (-7)(8)(9) + (7)(7)(3) = 540 − 504 + 147 = 183 → <strong>M = 510</strong></p>
    <ul>
        <li>Elemento a12 = -8, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  6   7   9 ]
[ -9  10   8 ]
[ -5   9   3 ]</pre>
    <p>Sarrus: (6)(10)(3) + (7)(8)(-5) + (9)(-9)(9) = 180 − 280 − 729 = -829; (9)(10)(-5) + (6)(8)(9) + (7)(-9)(3) = -450 + 432 − 189 = -207 → <strong>M = -622</strong></p>
    <ul>
        <li>Elemento a13 = 1, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  6  -7   9 ]
[ -9   7   8 ]
[ -5   6   3 ]</pre>
    <p>Sarrus: (6)(7)(3) + (-7)(8)(-5) + (9)(-9)(6) = 126 + 280 − 486 = -80; (9)(7)(-5) + (6)(8)(6) + (-7)(-9)(3) = -315 + 288 + 189 = 162 → <strong>M = -242</strong></p>
    <ul>
        <li>Elemento a14 = 9, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  6  -7   7 ]
[ -9   7  10 ]
[ -5   6   9 ]</pre>
    <p>Sarrus: (6)(7)(9) + (-7)(10)(-5) + (7)(-9)(6) = 378 + 350 − 378 = 350; (7)(7)(-5) + (6)(10)(6) + (-7)(-9)(9) = -245 + 360 + 567 = 682 → <strong>M = -332</strong></p>
    <p>det = +(-1)(510) −(-8)(-622) +(1)(-242) −(9)(-332) = <strong>-2740</strong></p>
    <p><strong>M14 = -2740</strong></p>
    <h4 style="color: #5C2C16;">Menor M24 (elemento -10)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -1  -8  -4  -4 ]
[  6  -7   7   9 ]
[ -9   7  10   8 ]
[ -5   6   9   3 ]</pre>
    <p>Desarrollo por la <strong>fila 1</strong>. Signos: + − + −</p>
    <ul>
        <li>Elemento a11 = -1, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -7   7   9 ]
[  7  10   8 ]
[  6   9   3 ]</pre>
    <p>Sarrus: (-7)(10)(3) + (7)(8)(6) + (9)(7)(9) = -210 + 336 + 567 = 693; (9)(10)(6) + (-7)(8)(9) + (7)(7)(3) = 540 − 504 + 147 = 183 → <strong>M = 510</strong></p>
    <ul>
        <li>Elemento a12 = -8, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  6   7   9 ]
[ -9  10   8 ]
[ -5   9   3 ]</pre>
    <p>Sarrus: (6)(10)(3) + (7)(8)(-5) + (9)(-9)(9) = 180 − 280 − 729 = -829; (9)(10)(-5) + (6)(8)(9) + (7)(-9)(3) = -450 + 432 − 189 = -207 → <strong>M = -622</strong></p>
    <ul>
        <li>Elemento a13 = -4, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  6  -7   9 ]
[ -9   7   8 ]
[ -5   6   3 ]</pre>
    <p>Sarrus: (6)(7)(3) + (-7)(8)(-5) + (9)(-9)(6) = 126 + 280 − 486 = -80; (9)(7)(-5) + (6)(8)(6) + (-7)(-9)(3) = -315 + 288 + 189 = 162 → <strong>M = -242</strong></p>
    <ul>
        <li>Elemento a14 = -4, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  6  -7   7 ]
[ -9   7  10 ]
[ -5   6   9 ]</pre>
    <p>Sarrus: (6)(7)(9) + (-7)(10)(-5) + (7)(-9)(6) = 378 + 350 − 378 = 350; (7)(7)(-5) + (6)(10)(6) + (-7)(-9)(9) = -245 + 360 + 567 = 682 → <strong>M = -332</strong></p>
    <p>det = +(-1)(510) −(-8)(-622) +(-4)(-242) −(-4)(-332) = <strong>-5846</strong></p>
    <p><strong>M24 = -5846</strong></p>
    <h4 style="color: #5C2C16;">Menor M34 (elemento 8)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -1  -8  -4  -4 ]
[ -1  -8   1   9 ]
[ -9   7  10   8 ]
[ -5   6   9   3 ]</pre>
    <p>Desarrollo por la <strong>fila 1</strong>. Signos: + − + −</p>
    <ul>
        <li>Elemento a11 = -1, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -8   1   9 ]
[  7  10   8 ]
[  6   9   3 ]</pre>
    <p>Sarrus: (-8)(10)(3) + (1)(8)(6) + (9)(7)(9) = -240 + 48 + 567 = 375; (9)(10)(6) + (-8)(8)(9) + (1)(7)(3) = 540 − 576 + 21 = -15 → <strong>M = 390</strong></p>
    <ul>
        <li>Elemento a12 = -8, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -1   1   9 ]
[ -9  10   8 ]
[ -5   9   3 ]</pre>
    <p>Sarrus: (-1)(10)(3) + (1)(8)(-5) + (9)(-9)(9) = -30 − 40 − 729 = -799; (9)(10)(-5) + (-1)(8)(9) + (1)(-9)(3) = -450 − 72 − 27 = -549 → <strong>M = -250</strong></p>
    <ul>
        <li>Elemento a13 = -4, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -1  -8   9 ]
[ -9   7   8 ]
[ -5   6   3 ]</pre>
    <p>Sarrus: (-1)(7)(3) + (-8)(8)(-5) + (9)(-9)(6) = -21 + 320 − 486 = -187; (9)(7)(-5) + (-1)(8)(6) + (-8)(-9)(3) = -315 − 48 + 216 = -147 → <strong>M = -40</strong></p>
    <ul>
        <li>Elemento a14 = -4, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -1  -8   1 ]
[ -9   7  10 ]
[ -5   6   9 ]</pre>
    <p>Sarrus: (-1)(7)(9) + (-8)(10)(-5) + (1)(-9)(6) = -63 + 400 − 54 = 283; (1)(7)(-5) + (-1)(10)(6) + (-8)(-9)(9) = -35 − 60 + 648 = 553 → <strong>M = -270</strong></p>
    <p>det = +(-1)(390) −(-8)(-250) +(-4)(-40) −(-4)(-270) = <strong>-3310</strong></p>
    <p><strong>M34 = -3310</strong></p>
    <h4 style="color: #5C2C16;">Menor M44 (elemento 8)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -1  -8  -4  -4 ]
[ -1  -8   1   9 ]
[  6  -7   7   9 ]
[ -5   6   9   3 ]</pre>
    <p>Desarrollo por la <strong>fila 1</strong>. Signos: + − + −</p>
    <ul>
        <li>Elemento a11 = -1, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -8   1   9 ]
[ -7   7   9 ]
[  6   9   3 ]</pre>
    <p>Sarrus: (-8)(7)(3) + (1)(9)(6) + (9)(-7)(9) = -168 + 54 − 567 = -681; (9)(7)(6) + (-8)(9)(9) + (1)(-7)(3) = 378 − 648 − 21 = -291 → <strong>M = -390</strong></p>
    <ul>
        <li>Elemento a12 = -8, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -1   1   9 ]
[  6   7   9 ]
[ -5   9   3 ]</pre>
    <p>Sarrus: (-1)(7)(3) + (1)(9)(-5) + (9)(6)(9) = -21 − 45 + 486 = 420; (9)(7)(-5) + (-1)(9)(9) + (1)(6)(3) = -315 − 81 + 18 = -378 → <strong>M = 798</strong></p>
    <ul>
        <li>Elemento a13 = -4, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -1  -8   9 ]
[  6  -7   9 ]
[ -5   6   3 ]</pre>
    <p>Sarrus: (-1)(-7)(3) + (-8)(9)(-5) + (9)(6)(6) = 21 + 360 + 324 = 705; (9)(-7)(-5) + (-1)(9)(6) + (-8)(6)(3) = 315 − 54 − 144 = 117 → <strong>M = 588</strong></p>
    <ul>
        <li>Elemento a14 = -4, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -1  -8   1 ]
[  6  -7   7 ]
[ -5   6   9 ]</pre>
    <p>Sarrus: (-1)(-7)(9) + (-8)(7)(-5) + (1)(6)(6) = 63 + 280 + 36 = 379; (1)(-7)(-5) + (-1)(7)(6) + (-8)(6)(9) = 35 − 42 − 432 = -439 → <strong>M = 818</strong></p>
    <p>det = +(-1)(-390) −(-8)(798) +(-4)(588) −(-4)(818) = <strong>7694</strong></p>
    <p><strong>M44 = 7694</strong></p>
    <h4 style="color: #5C2C16;">Menor M54 (elemento 0)</h4>
    <p>El elemento es 0, el término vale 0 y no hace falta calcular el menor.</p>
    <h4 style="color: #5C2C16;">Resultado</h4>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;">det(A) = −(6)(-2740) +(-10)(-5846) −(8)(-3310) +(8)(7694) + 0 = <strong>162932</strong></p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 33</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  10  -10   -2    4    4 ]
[   2    4    9    2    2 ]
[   2   -5   -3    6   -8 ]
[   5   10    6   -3    4 ]
[   1    8   -4    2    3 ]</pre>
    <p>Elijo la <strong>fila 1</strong> (10, -10, -2, 4, 4) por tener más ceros.</p>
    <p>Signos de la fila: + − + − +</p>
    <p>det(A) = + (10)·M11 − (-10)·M12 + (-2)·M13 − (4)·M14 + (4)·M15</p>
    <h4 style="color: #5C2C16;">Menor M11 (elemento 10)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  4   9   2   2 ]
[ -5  -3   6  -8 ]
[ 10   6  -3   4 ]
[  8  -4   2   3 ]</pre>
    <p>Desarrollo por la <strong>fila 1</strong>. Signos: + − + −</p>
    <ul>
        <li>Elemento a11 = 4, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -3   6  -8 ]
[  6  -3   4 ]
[ -4   2   3 ]</pre>
    <p>Sarrus: (-3)(-3)(3) + (6)(4)(-4) + (-8)(6)(2) = 27 − 96 − 96 = -165; (-8)(-3)(-4) + (-3)(4)(2) + (6)(6)(3) = -96 − 24 + 108 = -12 → <strong>M = -153</strong></p>
    <ul>
        <li>Elemento a12 = 9, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -5   6  -8 ]
[ 10  -3   4 ]
[  8   2   3 ]</pre>
    <p>Sarrus: (-5)(-3)(3) + (6)(4)(8) + (-8)(10)(2) = 45 + 192 − 160 = 77; (-8)(-3)(8) + (-5)(4)(2) + (6)(10)(3) = 192 − 40 + 180 = 332 → <strong>M = -255</strong></p>
    <ul>
        <li>Elemento a13 = 2, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -5  -3  -8 ]
[ 10   6   4 ]
[  8  -4   3 ]</pre>
    <p>Sarrus: (-5)(6)(3) + (-3)(4)(8) + (-8)(10)(-4) = -90 − 96 + 320 = 134; (-8)(6)(8) + (-5)(4)(-4) + (-3)(10)(3) = -384 + 80 − 90 = -394 → <strong>M = 528</strong></p>
    <ul>
        <li>Elemento a14 = 2, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -5  -3   6 ]
[ 10   6  -3 ]
[  8  -4   2 ]</pre>
    <p>Sarrus: (-5)(6)(2) + (-3)(-3)(8) + (6)(10)(-4) = -60 + 72 − 240 = -228; (6)(6)(8) + (-5)(-3)(-4) + (-3)(10)(2) = 288 − 60 − 60 = 168 → <strong>M = -396</strong></p>
    <p>det = +(4)(-153) −(9)(-255) +(2)(528) −(2)(-396) = <strong>3531</strong></p>
    <p><strong>M11 = 3531</strong></p>
    <h4 style="color: #5C2C16;">Menor M12 (elemento -10)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2   9   2   2 ]
[  2  -3   6  -8 ]
[  5   6  -3   4 ]
[  1  -4   2   3 ]</pre>
    <p>Desarrollo por la <strong>fila 1</strong>. Signos: + − + −</p>
    <ul>
        <li>Elemento a11 = 2, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -3   6  -8 ]
[  6  -3   4 ]
[ -4   2   3 ]</pre>
    <p>Sarrus: (-3)(-3)(3) + (6)(4)(-4) + (-8)(6)(2) = 27 − 96 − 96 = -165; (-8)(-3)(-4) + (-3)(4)(2) + (6)(6)(3) = -96 − 24 + 108 = -12 → <strong>M = -153</strong></p>
    <ul>
        <li>Elemento a12 = 9, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2   6  -8 ]
[  5  -3   4 ]
[  1   2   3 ]</pre>
    <p>Sarrus: (2)(-3)(3) + (6)(4)(1) + (-8)(5)(2) = -18 + 24 − 80 = -74; (-8)(-3)(1) + (2)(4)(2) + (6)(5)(3) = 24 + 16 + 90 = 130 → <strong>M = -204</strong></p>
    <ul>
        <li>Elemento a13 = 2, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2  -3  -8 ]
[  5   6   4 ]
[  1  -4   3 ]</pre>
    <p>Sarrus: (2)(6)(3) + (-3)(4)(1) + (-8)(5)(-4) = 36 − 12 + 160 = 184; (-8)(6)(1) + (2)(4)(-4) + (-3)(5)(3) = -48 − 32 − 45 = -125 → <strong>M = 309</strong></p>
    <ul>
        <li>Elemento a14 = 2, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2  -3   6 ]
[  5   6  -3 ]
[  1  -4   2 ]</pre>
    <p>Sarrus: (2)(6)(2) + (-3)(-3)(1) + (6)(5)(-4) = 24 + 9 − 120 = -87; (6)(6)(1) + (2)(-3)(-4) + (-3)(5)(2) = 36 + 24 − 30 = 30 → <strong>M = -117</strong></p>
    <p>det = +(2)(-153) −(9)(-204) +(2)(309) −(2)(-117) = <strong>2382</strong></p>
    <p><strong>M12 = 2382</strong></p>
    <h4 style="color: #5C2C16;">Menor M13 (elemento -2)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2   4   2   2 ]
[  2  -5   6  -8 ]
[  5  10  -3   4 ]
[  1   8   2   3 ]</pre>
    <p>Desarrollo por la <strong>fila 1</strong>. Signos: + − + −</p>
    <ul>
        <li>Elemento a11 = 2, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -5   6  -8 ]
[ 10  -3   4 ]
[  8   2   3 ]</pre>
    <p>Sarrus: (-5)(-3)(3) + (6)(4)(8) + (-8)(10)(2) = 45 + 192 − 160 = 77; (-8)(-3)(8) + (-5)(4)(2) + (6)(10)(3) = 192 − 40 + 180 = 332 → <strong>M = -255</strong></p>
    <ul>
        <li>Elemento a12 = 4, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2   6  -8 ]
[  5  -3   4 ]
[  1   2   3 ]</pre>
    <p>Sarrus: (2)(-3)(3) + (6)(4)(1) + (-8)(5)(2) = -18 + 24 − 80 = -74; (-8)(-3)(1) + (2)(4)(2) + (6)(5)(3) = 24 + 16 + 90 = 130 → <strong>M = -204</strong></p>
    <ul>
        <li>Elemento a13 = 2, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2  -5  -8 ]
[  5  10   4 ]
[  1   8   3 ]</pre>
    <p>Sarrus: (2)(10)(3) + (-5)(4)(1) + (-8)(5)(8) = 60 − 20 − 320 = -280; (-8)(10)(1) + (2)(4)(8) + (-5)(5)(3) = -80 + 64 − 75 = -91 → <strong>M = -189</strong></p>
    <ul>
        <li>Elemento a14 = 2, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2  -5   6 ]
[  5  10  -3 ]
[  1   8   2 ]</pre>
    <p>Sarrus: (2)(10)(2) + (-5)(-3)(1) + (6)(5)(8) = 40 + 15 + 240 = 295; (6)(10)(1) + (2)(-3)(8) + (-5)(5)(2) = 60 − 48 − 50 = -38 → <strong>M = 333</strong></p>
    <p>det = +(2)(-255) −(4)(-204) +(2)(-189) −(2)(333) = <strong>-738</strong></p>
    <p><strong>M13 = -738</strong></p>
    <h4 style="color: #5C2C16;">Menor M14 (elemento 4)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2   4   9   2 ]
[  2  -5  -3  -8 ]
[  5  10   6   4 ]
[  1   8  -4   3 ]</pre>
    <p>Desarrollo por la <strong>fila 1</strong>. Signos: + − + −</p>
    <ul>
        <li>Elemento a11 = 2, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -5  -3  -8 ]
[ 10   6   4 ]
[  8  -4   3 ]</pre>
    <p>Sarrus: (-5)(6)(3) + (-3)(4)(8) + (-8)(10)(-4) = -90 − 96 + 320 = 134; (-8)(6)(8) + (-5)(4)(-4) + (-3)(10)(3) = -384 + 80 − 90 = -394 → <strong>M = 528</strong></p>
    <ul>
        <li>Elemento a12 = 4, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2  -3  -8 ]
[  5   6   4 ]
[  1  -4   3 ]</pre>
    <p>Sarrus: (2)(6)(3) + (-3)(4)(1) + (-8)(5)(-4) = 36 − 12 + 160 = 184; (-8)(6)(1) + (2)(4)(-4) + (-3)(5)(3) = -48 − 32 − 45 = -125 → <strong>M = 309</strong></p>
    <ul>
        <li>Elemento a13 = 9, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2  -5  -8 ]
[  5  10   4 ]
[  1   8   3 ]</pre>
    <p>Sarrus: (2)(10)(3) + (-5)(4)(1) + (-8)(5)(8) = 60 − 20 − 320 = -280; (-8)(10)(1) + (2)(4)(8) + (-5)(5)(3) = -80 + 64 − 75 = -91 → <strong>M = -189</strong></p>
    <ul>
        <li>Elemento a14 = 2, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2  -5  -3 ]
[  5  10   6 ]
[  1   8  -4 ]</pre>
    <p>Sarrus: (2)(10)(-4) + (-5)(6)(1) + (-3)(5)(8) = -80 − 30 − 120 = -230; (-3)(10)(1) + (2)(6)(8) + (-5)(5)(-4) = -30 + 96 + 100 = 166 → <strong>M = -396</strong></p>
    <p>det = +(2)(528) −(4)(309) +(9)(-189) −(2)(-396) = <strong>-1089</strong></p>
    <p><strong>M14 = -1089</strong></p>
    <h4 style="color: #5C2C16;">Menor M15 (elemento 4)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2   4   9   2 ]
[  2  -5  -3   6 ]
[  5  10   6  -3 ]
[  1   8  -4   2 ]</pre>
    <p>Desarrollo por la <strong>fila 1</strong>. Signos: + − + −</p>
    <ul>
        <li>Elemento a11 = 2, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -5  -3   6 ]
[ 10   6  -3 ]
[  8  -4   2 ]</pre>
    <p>Sarrus: (-5)(6)(2) + (-3)(-3)(8) + (6)(10)(-4) = -60 + 72 − 240 = -228; (6)(6)(8) + (-5)(-3)(-4) + (-3)(10)(2) = 288 − 60 − 60 = 168 → <strong>M = -396</strong></p>
    <ul>
        <li>Elemento a12 = 4, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2  -3   6 ]
[  5   6  -3 ]
[  1  -4   2 ]</pre>
    <p>Sarrus: (2)(6)(2) + (-3)(-3)(1) + (6)(5)(-4) = 24 + 9 − 120 = -87; (6)(6)(1) + (2)(-3)(-4) + (-3)(5)(2) = 36 + 24 − 30 = 30 → <strong>M = -117</strong></p>
    <ul>
        <li>Elemento a13 = 9, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2  -5   6 ]
[  5  10  -3 ]
[  1   8   2 ]</pre>
    <p>Sarrus: (2)(10)(2) + (-5)(-3)(1) + (6)(5)(8) = 40 + 15 + 240 = 295; (6)(10)(1) + (2)(-3)(8) + (-5)(5)(2) = 60 − 48 − 50 = -38 → <strong>M = 333</strong></p>
    <ul>
        <li>Elemento a14 = 2, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2  -5  -3 ]
[  5  10   6 ]
[  1   8  -4 ]</pre>
    <p>Sarrus: (2)(10)(-4) + (-5)(6)(1) + (-3)(5)(8) = -80 − 30 − 120 = -230; (-3)(10)(1) + (2)(6)(8) + (-5)(5)(-4) = -30 + 96 + 100 = 166 → <strong>M = -396</strong></p>
    <p>det = +(2)(-396) −(4)(-117) +(9)(333) −(2)(-396) = <strong>3465</strong></p>
    <p><strong>M15 = 3465</strong></p>
    <h4 style="color: #5C2C16;">Resultado</h4>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;">det(A) = +(10)(3531) −(-10)(2382) +(-2)(-738) −(4)(-1089) +(4)(3465) = <strong>78822</strong></p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 34</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -5   -9   10    8    0 ]
[  -5   -9   -2    0   10 ]
[   3   -4   -5  -10    2 ]
[   1    8   -6   -4   -6 ]
[   7   -3    3   -1   -3 ]</pre>
    <p>Elijo la <strong>fila 1</strong> (-5, -9, 10, 8, 0) por tener más ceros.</p>
    <p>Signos de la fila: + − + − +</p>
    <p>det(A) = + (-5)·M11 − (-9)·M12 + (10)·M13 − (8)·M14 + (0)·M15</p>
    <h4 style="color: #5C2C16;">Menor M11 (elemento -5)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -9   -2    0   10 ]
[  -4   -5  -10    2 ]
[   8   -6   -4   -6 ]
[  -3    3   -1   -3 ]</pre>
    <p>Desarrollo por la <strong>fila 1</strong>. Signos: + − + −</p>
    <ul>
        <li>Elemento a11 = -9, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -5  -10    2 ]
[  -6   -4   -6 ]
[   3   -1   -3 ]</pre>
    <p>Sarrus: (-5)(-4)(-3) + (-10)(-6)(3) + (2)(-6)(-1) = -60 + 180 + 12 = 132; (2)(-4)(3) + (-5)(-6)(-1) + (-10)(-6)(-3) = -24 − 30 − 180 = -234 → <strong>M = 366</strong></p>
    <ul>
        <li>Elemento a12 = -2, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -4  -10    2 ]
[   8   -4   -6 ]
[  -3   -1   -3 ]</pre>
    <p>Sarrus: (-4)(-4)(-3) + (-10)(-6)(-3) + (2)(8)(-1) = -48 − 180 − 16 = -244; (2)(-4)(-3) + (-4)(-6)(-1) + (-10)(8)(-3) = 24 − 24 + 240 = 240 → <strong>M = -484</strong></p>
    <ul>
        <li>Elemento a14 = 10, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -4   -5  -10 ]
[   8   -6   -4 ]
[  -3    3   -1 ]</pre>
    <p>Sarrus: (-4)(-6)(-1) + (-5)(-4)(-3) + (-10)(8)(3) = -24 − 60 − 240 = -324; (-10)(-6)(-3) + (-4)(-4)(3) + (-5)(8)(-1) = -180 + 48 + 40 = -92 → <strong>M = -232</strong></p>
    <p>det = +(-9)(366) −(-2)(-484) + 0 −(10)(-232) = <strong>-1942</strong></p>
    <p><strong>M11 = -1942</strong></p>
    <h4 style="color: #5C2C16;">Menor M12 (elemento -9)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -5   -2    0   10 ]
[   3   -5  -10    2 ]
[   1   -6   -4   -6 ]
[   7    3   -1   -3 ]</pre>
    <p>Desarrollo por la <strong>fila 1</strong>. Signos: + − + −</p>
    <ul>
        <li>Elemento a11 = -5, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -5  -10    2 ]
[  -6   -4   -6 ]
[   3   -1   -3 ]</pre>
    <p>Sarrus: (-5)(-4)(-3) + (-10)(-6)(3) + (2)(-6)(-1) = -60 + 180 + 12 = 132; (2)(-4)(3) + (-5)(-6)(-1) + (-10)(-6)(-3) = -24 − 30 − 180 = -234 → <strong>M = 366</strong></p>
    <ul>
        <li>Elemento a12 = -2, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   3  -10    2 ]
[   1   -4   -6 ]
[   7   -1   -3 ]</pre>
    <p>Sarrus: (3)(-4)(-3) + (-10)(-6)(7) + (2)(1)(-1) = 36 + 420 − 2 = 454; (2)(-4)(7) + (3)(-6)(-1) + (-10)(1)(-3) = -56 + 18 + 30 = -8 → <strong>M = 462</strong></p>
    <ul>
        <li>Elemento a14 = 10, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   3   -5  -10 ]
[   1   -6   -4 ]
[   7    3   -1 ]</pre>
    <p>Sarrus: (3)(-6)(-1) + (-5)(-4)(7) + (-10)(1)(3) = 18 + 140 − 30 = 128; (-10)(-6)(7) + (3)(-4)(3) + (-5)(1)(-1) = 420 − 36 + 5 = 389 → <strong>M = -261</strong></p>
    <p>det = +(-5)(366) −(-2)(462) + 0 −(10)(-261) = <strong>1704</strong></p>
    <p><strong>M12 = 1704</strong></p>
    <h4 style="color: #5C2C16;">Menor M13 (elemento 10)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -5   -9    0   10 ]
[   3   -4  -10    2 ]
[   1    8   -4   -6 ]
[   7   -3   -1   -3 ]</pre>
    <p>Desarrollo por la <strong>fila 1</strong>. Signos: + − + −</p>
    <ul>
        <li>Elemento a11 = -5, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  -4  -10    2 ]
[   8   -4   -6 ]
[  -3   -1   -3 ]</pre>
    <p>Sarrus: (-4)(-4)(-3) + (-10)(-6)(-3) + (2)(8)(-1) = -48 − 180 − 16 = -244; (2)(-4)(-3) + (-4)(-6)(-1) + (-10)(8)(-3) = 24 − 24 + 240 = 240 → <strong>M = -484</strong></p>
    <ul>
        <li>Elemento a12 = -9, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   3  -10    2 ]
[   1   -4   -6 ]
[   7   -1   -3 ]</pre>
    <p>Sarrus: (3)(-4)(-3) + (-10)(-6)(7) + (2)(1)(-1) = 36 + 420 − 2 = 454; (2)(-4)(7) + (3)(-6)(-1) + (-10)(1)(-3) = -56 + 18 + 30 = -8 → <strong>M = 462</strong></p>
    <ul>
        <li>Elemento a14 = 10, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[   3   -4  -10 ]
[   1    8   -4 ]
[   7   -3   -1 ]</pre>
    <p>Sarrus: (3)(8)(-1) + (-4)(-4)(7) + (-10)(1)(-3) = -24 + 112 + 30 = 118; (-10)(8)(7) + (3)(-4)(-3) + (-4)(1)(-1) = -560 + 36 + 4 = -520 → <strong>M = 638</strong></p>
    <p>det = +(-5)(-484) −(-9)(462) + 0 −(10)(638) = <strong>198</strong></p>
    <p><strong>M13 = 198</strong></p>
    <h4 style="color: #5C2C16;">Menor M14 (elemento 8)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -5  -9  -2  10 ]
[  3  -4  -5   2 ]
[  1   8  -6  -6 ]
[  7  -3   3  -3 ]</pre>
    <p>Desarrollo por la <strong>fila 1</strong>. Signos: + − + −</p>
    <ul>
        <li>Elemento a11 = -5, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -4  -5   2 ]
[  8  -6  -6 ]
[ -3   3  -3 ]</pre>
    <p>Sarrus: (-4)(-6)(-3) + (-5)(-6)(-3) + (2)(8)(3) = -72 − 90 + 48 = -114; (2)(-6)(-3) + (-4)(-6)(3) + (-5)(8)(-3) = 36 + 72 + 120 = 228 → <strong>M = -342</strong></p>
    <ul>
        <li>Elemento a12 = -9, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  3  -5   2 ]
[  1  -6  -6 ]
[  7   3  -3 ]</pre>
    <p>Sarrus: (3)(-6)(-3) + (-5)(-6)(7) + (2)(1)(3) = 54 + 210 + 6 = 270; (2)(-6)(7) + (3)(-6)(3) + (-5)(1)(-3) = -84 − 54 + 15 = -123 → <strong>M = 393</strong></p>
    <ul>
        <li>Elemento a13 = -2, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  3  -4   2 ]
[  1   8  -6 ]
[  7  -3  -3 ]</pre>
    <p>Sarrus: (3)(8)(-3) + (-4)(-6)(7) + (2)(1)(-3) = -72 + 168 − 6 = 90; (2)(8)(7) + (3)(-6)(-3) + (-4)(1)(-3) = 112 + 54 + 12 = 178 → <strong>M = -88</strong></p>
    <ul>
        <li>Elemento a14 = 10, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  3  -4  -5 ]
[  1   8  -6 ]
[  7  -3   3 ]</pre>
    <p>Sarrus: (3)(8)(3) + (-4)(-6)(7) + (-5)(1)(-3) = 72 + 168 + 15 = 255; (-5)(8)(7) + (3)(-6)(-3) + (-4)(1)(3) = -280 + 54 − 12 = -238 → <strong>M = 493</strong></p>
    <p>det = +(-5)(-342) −(-9)(393) +(-2)(-88) −(10)(493) = <strong>493</strong></p>
    <p><strong>M14 = 493</strong></p>
    <h4 style="color: #5C2C16;">Menor M15 (elemento 0)</h4>
    <p>El elemento es 0, el término vale 0 y no hace falta calcular el menor.</p>
    <h4 style="color: #5C2C16;">Resultado</h4>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;">det(A) = +(-5)(-1942) −(-9)(1704) +(10)(198) −(8)(493) + 0 = <strong>23082</strong></p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 35</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  2   0  -5  -4   0 ]
[  8  10   8  10  -5 ]
[ 10  -9   3  -4  -3 ]
[ -3   9   4  -8   3 ]
[  2  -8   2  -1  -6 ]</pre>
    <p>Elijo la <strong>fila 1</strong> (2, 0, -5, -4, 0) por tener más ceros.</p>
    <p>Signos de la fila: + − + − +</p>
    <p>det(A) = + (2)·M11 − (0)·M12 + (-5)·M13 − (-4)·M14 + (0)·M15</p>
    <h4 style="color: #5C2C16;">Menor M11 (elemento 2)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ 10   8  10  -5 ]
[ -9   3  -4  -3 ]
[  9   4  -8   3 ]
[ -8   2  -1  -6 ]</pre>
    <p>Desarrollo por la <strong>fila 1</strong>. Signos: + − + −</p>
    <ul>
        <li>Elemento a11 = 10, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  3  -4  -3 ]
[  4  -8   3 ]
[  2  -1  -6 ]</pre>
    <p>Sarrus: (3)(-8)(-6) + (-4)(3)(2) + (-3)(4)(-1) = 144 − 24 + 12 = 132; (-3)(-8)(2) + (3)(3)(-1) + (-4)(4)(-6) = 48 − 9 + 96 = 135 → <strong>M = -3</strong></p>
    <ul>
        <li>Elemento a12 = 8, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -9  -4  -3 ]
[  9  -8   3 ]
[ -8  -1  -6 ]</pre>
    <p>Sarrus: (-9)(-8)(-6) + (-4)(3)(-8) + (-3)(9)(-1) = -432 + 96 + 27 = -309; (-3)(-8)(-8) + (-9)(3)(-1) + (-4)(9)(-6) = -192 + 27 + 216 = 51 → <strong>M = -360</strong></p>
    <ul>
        <li>Elemento a13 = 10, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -9   3  -3 ]
[  9   4   3 ]
[ -8   2  -6 ]</pre>
    <p>Sarrus: (-9)(4)(-6) + (3)(3)(-8) + (-3)(9)(2) = 216 − 72 − 54 = 90; (-3)(4)(-8) + (-9)(3)(2) + (3)(9)(-6) = 96 − 54 − 162 = -120 → <strong>M = 210</strong></p>
    <ul>
        <li>Elemento a14 = -5, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -9   3  -4 ]
[  9   4  -8 ]
[ -8   2  -1 ]</pre>
    <p>Sarrus: (-9)(4)(-1) + (3)(-8)(-8) + (-4)(9)(2) = 36 + 192 − 72 = 156; (-4)(4)(-8) + (-9)(-8)(2) + (3)(9)(-1) = 128 + 144 − 27 = 245 → <strong>M = -89</strong></p>
    <p>det = +(10)(-3) −(8)(-360) +(10)(210) −(-5)(-89) = <strong>4505</strong></p>
    <p><strong>M11 = 4505</strong></p>
    <h4 style="color: #5C2C16;">Menor M12 (elemento 0)</h4>
    <p>El elemento es 0, el término vale 0 y no hace falta calcular el menor.</p>
    <h4 style="color: #5C2C16;">Menor M13 (elemento -5)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  8  10  10  -5 ]
[ 10  -9  -4  -3 ]
[ -3   9  -8   3 ]
[  2  -8  -1  -6 ]</pre>
    <p>Desarrollo por la <strong>fila 1</strong>. Signos: + − + −</p>
    <ul>
        <li>Elemento a11 = 8, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -9  -4  -3 ]
[  9  -8   3 ]
[ -8  -1  -6 ]</pre>
    <p>Sarrus: (-9)(-8)(-6) + (-4)(3)(-8) + (-3)(9)(-1) = -432 + 96 + 27 = -309; (-3)(-8)(-8) + (-9)(3)(-1) + (-4)(9)(-6) = -192 + 27 + 216 = 51 → <strong>M = -360</strong></p>
    <ul>
        <li>Elemento a12 = 10, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ 10  -4  -3 ]
[ -3  -8   3 ]
[  2  -1  -6 ]</pre>
    <p>Sarrus: (10)(-8)(-6) + (-4)(3)(2) + (-3)(-3)(-1) = 480 − 24 − 9 = 447; (-3)(-8)(2) + (10)(3)(-1) + (-4)(-3)(-6) = 48 − 30 − 72 = -54 → <strong>M = 501</strong></p>
    <ul>
        <li>Elemento a13 = 10, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ 10  -9  -3 ]
[ -3   9   3 ]
[  2  -8  -6 ]</pre>
    <p>Sarrus: (10)(9)(-6) + (-9)(3)(2) + (-3)(-3)(-8) = -540 − 54 − 72 = -666; (-3)(9)(2) + (10)(3)(-8) + (-9)(-3)(-6) = -54 − 240 − 162 = -456 → <strong>M = -210</strong></p>
    <ul>
        <li>Elemento a14 = -5, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ 10  -9  -4 ]
[ -3   9  -8 ]
[  2  -8  -1 ]</pre>
    <p>Sarrus: (10)(9)(-1) + (-9)(-8)(2) + (-4)(-3)(-8) = -90 + 144 − 96 = -42; (-4)(9)(2) + (10)(-8)(-8) + (-9)(-3)(-1) = -72 + 640 − 27 = 541 → <strong>M = -583</strong></p>
    <p>det = +(8)(-360) −(10)(501) +(10)(-210) −(-5)(-583) = <strong>-12905</strong></p>
    <p><strong>M13 = -12905</strong></p>
    <h4 style="color: #5C2C16;">Menor M14 (elemento -4)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  8  10   8  -5 ]
[ 10  -9   3  -3 ]
[ -3   9   4   3 ]
[  2  -8   2  -6 ]</pre>
    <p>Desarrollo por la <strong>fila 1</strong>. Signos: + − + −</p>
    <ul>
        <li>Elemento a11 = 8, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -9   3  -3 ]
[  9   4   3 ]
[ -8   2  -6 ]</pre>
    <p>Sarrus: (-9)(4)(-6) + (3)(3)(-8) + (-3)(9)(2) = 216 − 72 − 54 = 90; (-3)(4)(-8) + (-9)(3)(2) + (3)(9)(-6) = 96 − 54 − 162 = -120 → <strong>M = 210</strong></p>
    <ul>
        <li>Elemento a12 = 10, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ 10   3  -3 ]
[ -3   4   3 ]
[  2   2  -6 ]</pre>
    <p>Sarrus: (10)(4)(-6) + (3)(3)(2) + (-3)(-3)(2) = -240 + 18 + 18 = -204; (-3)(4)(2) + (10)(3)(2) + (3)(-3)(-6) = -24 + 60 + 54 = 90 → <strong>M = -294</strong></p>
    <ul>
        <li>Elemento a13 = 8, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ 10  -9  -3 ]
[ -3   9   3 ]
[  2  -8  -6 ]</pre>
    <p>Sarrus: (10)(9)(-6) + (-9)(3)(2) + (-3)(-3)(-8) = -540 − 54 − 72 = -666; (-3)(9)(2) + (10)(3)(-8) + (-9)(-3)(-6) = -54 − 240 − 162 = -456 → <strong>M = -210</strong></p>
    <ul>
        <li>Elemento a14 = -5, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ 10  -9   3 ]
[ -3   9   4 ]
[  2  -8   2 ]</pre>
    <p>Sarrus: (10)(9)(2) + (-9)(4)(2) + (3)(-3)(-8) = 180 − 72 + 72 = 180; (3)(9)(2) + (10)(4)(-8) + (-9)(-3)(2) = 54 − 320 + 54 = -212 → <strong>M = 392</strong></p>
    <p>det = +(8)(210) −(10)(-294) +(8)(-210) −(-5)(392) = <strong>4900</strong></p>
    <p><strong>M14 = 4900</strong></p>
    <h4 style="color: #5C2C16;">Menor M15 (elemento 0)</h4>
    <p>El elemento es 0, el término vale 0 y no hace falta calcular el menor.</p>
    <h4 style="color: #5C2C16;">Resultado</h4>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;">det(A) = +(2)(4505) + 0 +(-5)(-12905) −(-4)(4900) + 0 = <strong>93135</strong></p>
    <hr style="border: 1px dashed #A0522D; margin: 20px 0;">
    <h3 style="color: #8B4513;">Ejercicio 36</h3>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -5  -5  -5  -9  -5 ]
[ -9   1  -1  -2  -1 ]
[  3   2  -9   0   8 ]
[ -9  -8  -2  -4  -3 ]
[  4   4   1   3   7 ]</pre>
    <p>Elijo la <strong>fila 3</strong> (3, 2, -9, 0, 8) por tener más ceros.</p>
    <p>Signos de la fila: + − + − +</p>
    <p>det(A) = + (3)·M31 − (2)·M32 + (-9)·M33 − (0)·M34 + (8)·M35</p>
    <h4 style="color: #5C2C16;">Menor M31 (elemento 3)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -5  -5  -9  -5 ]
[  1  -1  -2  -1 ]
[ -8  -2  -4  -3 ]
[  4   1   3   7 ]</pre>
    <p>Desarrollo por la <strong>fila 1</strong>. Signos: + − + −</p>
    <ul>
        <li>Elemento a11 = -5, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -1  -2  -1 ]
[ -2  -4  -3 ]
[  1   3   7 ]</pre>
    <p>Sarrus: (-1)(-4)(7) + (-2)(-3)(1) + (-1)(-2)(3) = 28 + 6 + 6 = 40; (-1)(-4)(1) + (-1)(-3)(3) + (-2)(-2)(7) = 4 + 9 + 28 = 41 → <strong>M = -1</strong></p>
    <ul>
        <li>Elemento a12 = -5, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1  -2  -1 ]
[ -8  -4  -3 ]
[  4   3   7 ]</pre>
    <p>Sarrus: (1)(-4)(7) + (-2)(-3)(4) + (-1)(-8)(3) = -28 + 24 + 24 = 20; (-1)(-4)(4) + (1)(-3)(3) + (-2)(-8)(7) = 16 − 9 + 112 = 119 → <strong>M = -99</strong></p>
    <ul>
        <li>Elemento a13 = -9, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1  -1  -1 ]
[ -8  -2  -3 ]
[  4   1   7 ]</pre>
    <p>Sarrus: (1)(-2)(7) + (-1)(-3)(4) + (-1)(-8)(1) = -14 + 12 + 8 = 6; (-1)(-2)(4) + (1)(-3)(1) + (-1)(-8)(7) = 8 − 3 + 56 = 61 → <strong>M = -55</strong></p>
    <ul>
        <li>Elemento a14 = -5, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1  -1  -2 ]
[ -8  -2  -4 ]
[  4   1   3 ]</pre>
    <p>Sarrus: (1)(-2)(3) + (-1)(-4)(4) + (-2)(-8)(1) = -6 + 16 + 16 = 26; (-2)(-2)(4) + (1)(-4)(1) + (-1)(-8)(3) = 16 − 4 + 24 = 36 → <strong>M = -10</strong></p>
    <p>det = +(-5)(-1) −(-5)(-99) +(-9)(-55) −(-5)(-10) = <strong>-45</strong></p>
    <p><strong>M31 = -45</strong></p>
    <h4 style="color: #5C2C16;">Menor M32 (elemento 2)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -5  -5  -9  -5 ]
[ -9  -1  -2  -1 ]
[ -9  -2  -4  -3 ]
[  4   1   3   7 ]</pre>
    <p>Desarrollo por la <strong>fila 1</strong>. Signos: + − + −</p>
    <ul>
        <li>Elemento a11 = -5, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -1  -2  -1 ]
[ -2  -4  -3 ]
[  1   3   7 ]</pre>
    <p>Sarrus: (-1)(-4)(7) + (-2)(-3)(1) + (-1)(-2)(3) = 28 + 6 + 6 = 40; (-1)(-4)(1) + (-1)(-3)(3) + (-2)(-2)(7) = 4 + 9 + 28 = 41 → <strong>M = -1</strong></p>
    <ul>
        <li>Elemento a12 = -5, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -9  -2  -1 ]
[ -9  -4  -3 ]
[  4   3   7 ]</pre>
    <p>Sarrus: (-9)(-4)(7) + (-2)(-3)(4) + (-1)(-9)(3) = 252 + 24 + 27 = 303; (-1)(-4)(4) + (-9)(-3)(3) + (-2)(-9)(7) = 16 + 81 + 126 = 223 → <strong>M = 80</strong></p>
    <ul>
        <li>Elemento a13 = -9, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -9  -1  -1 ]
[ -9  -2  -3 ]
[  4   1   7 ]</pre>
    <p>Sarrus: (-9)(-2)(7) + (-1)(-3)(4) + (-1)(-9)(1) = 126 + 12 + 9 = 147; (-1)(-2)(4) + (-9)(-3)(1) + (-1)(-9)(7) = 8 + 27 + 63 = 98 → <strong>M = 49</strong></p>
    <ul>
        <li>Elemento a14 = -5, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -9  -1  -2 ]
[ -9  -2  -4 ]
[  4   1   3 ]</pre>
    <p>Sarrus: (-9)(-2)(3) + (-1)(-4)(4) + (-2)(-9)(1) = 54 + 16 + 18 = 88; (-2)(-2)(4) + (-9)(-4)(1) + (-1)(-9)(3) = 16 + 36 + 27 = 79 → <strong>M = 9</strong></p>
    <p>det = +(-5)(-1) −(-5)(80) +(-9)(49) −(-5)(9) = <strong>9</strong></p>
    <p><strong>M32 = 9</strong></p>
    <h4 style="color: #5C2C16;">Menor M33 (elemento -9)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -5  -5  -9  -5 ]
[ -9   1  -2  -1 ]
[ -9  -8  -4  -3 ]
[  4   4   3   7 ]</pre>
    <p>Desarrollo por la <strong>fila 1</strong>. Signos: + − + −</p>
    <ul>
        <li>Elemento a11 = -5, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1  -2  -1 ]
[ -8  -4  -3 ]
[  4   3   7 ]</pre>
    <p>Sarrus: (1)(-4)(7) + (-2)(-3)(4) + (-1)(-8)(3) = -28 + 24 + 24 = 20; (-1)(-4)(4) + (1)(-3)(3) + (-2)(-8)(7) = 16 − 9 + 112 = 119 → <strong>M = -99</strong></p>
    <ul>
        <li>Elemento a12 = -5, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -9  -2  -1 ]
[ -9  -4  -3 ]
[  4   3   7 ]</pre>
    <p>Sarrus: (-9)(-4)(7) + (-2)(-3)(4) + (-1)(-9)(3) = 252 + 24 + 27 = 303; (-1)(-4)(4) + (-9)(-3)(3) + (-2)(-9)(7) = 16 + 81 + 126 = 223 → <strong>M = 80</strong></p>
    <ul>
        <li>Elemento a13 = -9, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -9   1  -1 ]
[ -9  -8  -3 ]
[  4   4   7 ]</pre>
    <p>Sarrus: (-9)(-8)(7) + (1)(-3)(4) + (-1)(-9)(4) = 504 − 12 + 36 = 528; (-1)(-8)(4) + (-9)(-3)(4) + (1)(-9)(7) = 32 + 108 − 63 = 77 → <strong>M = 451</strong></p>
    <ul>
        <li>Elemento a14 = -5, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -9   1  -2 ]
[ -9  -8  -4 ]
[  4   4   3 ]</pre>
    <p>Sarrus: (-9)(-8)(3) + (1)(-4)(4) + (-2)(-9)(4) = 216 − 16 + 72 = 272; (-2)(-8)(4) + (-9)(-4)(4) + (1)(-9)(3) = 64 + 144 − 27 = 181 → <strong>M = 91</strong></p>
    <p>det = +(-5)(-99) −(-5)(80) +(-9)(451) −(-5)(91) = <strong>-2709</strong></p>
    <p><strong>M33 = -2709</strong></p>
    <h4 style="color: #5C2C16;">Menor M34 (elemento 0)</h4>
    <p>El elemento es 0, el término vale 0 y no hace falta calcular el menor.</p>
    <h4 style="color: #5C2C16;">Menor M35 (elemento 8)</h4>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -5  -5  -5  -9 ]
[ -9   1  -1  -2 ]
[ -9  -8  -2  -4 ]
[  4   4   1   3 ]</pre>
    <p>Desarrollo por la <strong>fila 1</strong>. Signos: + − + −</p>
    <ul>
        <li>Elemento a11 = -5, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[  1  -1  -2 ]
[ -8  -2  -4 ]
[  4   1   3 ]</pre>
    <p>Sarrus: (1)(-2)(3) + (-1)(-4)(4) + (-2)(-8)(1) = -6 + 16 + 16 = 26; (-2)(-2)(4) + (1)(-4)(1) + (-1)(-8)(3) = 16 − 4 + 24 = 36 → <strong>M = -10</strong></p>
    <ul>
        <li>Elemento a12 = -5, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -9  -1  -2 ]
[ -9  -2  -4 ]
[  4   1   3 ]</pre>
    <p>Sarrus: (-9)(-2)(3) + (-1)(-4)(4) + (-2)(-9)(1) = 54 + 16 + 18 = 88; (-2)(-2)(4) + (-9)(-4)(1) + (-1)(-9)(3) = 16 + 36 + 27 = 79 → <strong>M = 9</strong></p>
    <ul>
        <li>Elemento a13 = -5, signo +. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -9   1  -2 ]
[ -9  -8  -4 ]
[  4   4   3 ]</pre>
    <p>Sarrus: (-9)(-8)(3) + (1)(-4)(4) + (-2)(-9)(4) = 216 − 16 + 72 = 272; (-2)(-8)(4) + (-9)(-4)(4) + (1)(-9)(3) = 64 + 144 − 27 = 181 → <strong>M = 91</strong></p>
    <ul>
        <li>Elemento a14 = -9, signo −. Menor 3×3:</li>
    </ul>
<pre style="width: fit-content; max-width: 100%; margin: 15px auto; padding: 10px 18px; overflow-x: auto; font-family: monospace; font-size: 16px; line-height: 1.4; background-color: #FAF0E6; border: 2px solid #8B4513; border-radius: 8px;">[ -9   1  -1 ]
[ -9  -8  -2 ]
[  4   4   1 ]</pre>
    <p>Sarrus: (-9)(-8)(1) + (1)(-2)(4) + (-1)(-9)(4) = 72 − 8 + 36 = 100; (-1)(-8)(4) + (-9)(-2)(4) + (1)(-9)(1) = 32 + 72 − 9 = 95 → <strong>M = 5</strong></p>
    <p>det = +(-5)(-10) −(-5)(9) +(-5)(91) −(-9)(5) = <strong>-315</strong></p>
    <p><strong>M35 = -315</strong></p>
    <h4 style="color: #5C2C16;">Resultado</h4>
    <p style="background-color: #F5E6D3; padding: 10px; border-radius: 8px; font-weight: bold; text-align: center;">det(A) = +(3)(-45) −(2)(9) +(-9)(-2709) + 0 +(8)(-315) = <strong>21708</strong></p>
`;