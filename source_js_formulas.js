const chapters = [
  {
    "part": "Part 1",
    "name": "Mathematical Logic",
    "color": "#a78bfa",
    "topics": [
      [
        "Basic connectives",
        [
          "Negation: ¬p (true when p is false)",
          "Conjunction: p ∧ q (true only when both are true)",
          "Disjunction: p ∨ q (false only when both are false)",
          "Implication: p → q ≡ ¬p ∨ q (false only when p is true and q is false)",
          "Biconditional: p ↔ q (true when p and q have the same truth value)"
        ]
      ],
      [
        "Conditional variations",
        [
          "Converse of p → q: q → p",
          "Inverse of p → q: ¬p → ¬q",
          "Contrapositive: ¬q → ¬p",
          "p → q ≡ ¬q → ¬p"
        ]
      ],
      [
        "Negation and algebra of statements",
        [
          "¬(¬p) ≡ p",
          "¬(p ∧ q) ≡ ¬p ∨ ¬q",
          "¬(p ∨ q) ≡ ¬p ∧ ¬q",
          "¬(p → q) ≡ p ∧ ¬q",
          "¬(p ↔ q) ≡ (p ∧ ¬q) ∨ (q ∧ ¬p)",
          "Idempotent: p ∨ p ≡ p; p ∧ p ≡ p",
          "Identity: p ∨ F ≡ p; p ∧ T ≡ p; p ∨ T ≡ T; p ∧ F ≡ F",
          "Complement: p ∨ ¬p ≡ T; p ∧ ¬p ≡ F",
          "Absorption: p ∨ (p ∧ q) ≡ p; p ∧ (p ∨ q) ≡ p",
          "Duality: interchange ∨ with ∧ and T with F; keep ¬ unchanged"
        ]
      ],
      [
        "Quantifiers and switching",
        [
          "Negation of ∀x P(x): ∃x ¬P(x)",
          "Negation of ∃x P(x): ∀x ¬P(x)",
          "Series switches: ∧ (AND); parallel switches: ∨ (OR)"
        ]
      ]
    ]
  },
  {
    "part": "Part 1",
    "name": "Matrices",
    "color": "#c084fc",
    "topics": [
      [
        "Basic operations",
        [
          "Order of a matrix = number of rows × number of columns",
          "(Aᵀ)ᵀ = A",
          "(kA)ᵀ = kAᵀ",
          "(A + B)ᵀ = Aᵀ + Bᵀ",
          "(AB)ᵀ = BᵀAᵀ",
          "Symmetric matrix: Aᵀ = A",
          "Skew-symmetric matrix: Aᵀ = −A",
          "Orthogonal matrix: AᵀA = AAᵀ = I"
        ]
      ],
      [
        "Determinant, adjoint and inverse",
        [
          "For a 2×2 matrix A = [[a,b],[c,d]], |A| = ad − bc",
          "A is singular if |A| = 0; non-singular if |A| ≠ 0",
          "A⁻¹ = adj(A)/|A|, when |A| ≠ 0",
          "AA⁻¹ = A⁻¹A = I",
          "(AB)⁻¹ = B⁻¹A⁻¹",
          "(A⁻¹)⁻¹ = A",
          "(Aᵀ)⁻¹ = (A⁻¹)ᵀ",
          "|A⁻¹| = 1/|A|",
          "For order n: |adj(A)| = |A|ⁿ⁻¹"
        ]
      ],
      [
        "Linear equations",
        [
          "For AX = B with |A| ≠ 0: X = A⁻¹B",
          "Elementary row/column operations: interchange; multiply by non-zero k; add k times one row/column to another"
        ]
      ]
    ]
  },
  {
    "part": "Part 1",
    "name": "Trigonometric Functions",
    "color": "#8b5cf6",
    "topics": [
      [
        "General solutions",
        [
          "sin θ = 0 ⇒ θ = nπ",
          "cos θ = 0 ⇒ θ = (2n + 1)π/2",
          "tan θ = 0 ⇒ θ = nπ",
          "sin θ = sin α ⇒ θ = nπ + (−1)ⁿα",
          "cos θ = cos α ⇒ θ = 2nπ ± α",
          "tan θ = tan α ⇒ θ = nπ + α",
          "sin²θ = sin²α or cos²θ = cos²α or tan²θ = tan²α ⇒ θ = nπ ± α; n ∈ ℤ"
        ]
      ],
      [
        "Triangle formulae",
        [
          "Sine rule: a/sin A = b/sin B = c/sin C = 2R",
          "Cosine rule: a² = b² + c² − 2bc cos A (cyclic forms for b² and c²)",
          "Projection rule: a = b cos C + c cos B (cyclic forms)",
          "Semiperimeter: s = (a+b+c)/2",
          "Area: Δ = ½bc sin A = ½ca sin B = ½ab sin C",
          "Heron: Δ = √[s(s−a)(s−b)(s−c)]",
          "Δ = abc/(4R) = rs"
        ]
      ],
      [
        "Half-angle and polar coordinates",
        [
          "sin(A/2) = √[(s−b)(s−c)/(bc)]",
          "cos(A/2) = √[s(s−a)/(bc)]",
          "tan(A/2) = √[(s−b)(s−c)/(s(s−a))]",
          "x = r cos θ; y = r sin θ; r² = x² + y²; tan θ = y/x"
        ]
      ],
      [
        "Inverse trigonometric identities",
        [
          "sin⁻¹x + cos⁻¹x = π/2 (−1 ≤ x ≤ 1)",
          "tan⁻¹x + cot⁻¹x = π/2 (principal-value convention)",
          "sin(sin⁻¹x)=x; cos(cos⁻¹x)=x; tan(tan⁻¹x)=x"
        ]
      ]
    ]
  },
  {
    "part": "Part 1",
    "name": "Pair of Straight Lines",
    "color": "#a855f7",
    "topics": [
      [
        "Combined equation",
        [
          "Pair of lines through origin: ax² + 2hxy + by² = 0",
          "Putting y = mx gives bm² + 2hm + a = 0",
          "Slopes m₁,m₂: m₁ + m₂ = −2h/b; m₁m₂ = a/b (b ≠ 0)",
          "Angle between lines: tan θ = 2√(h²−ab)/|a+b|"
        ]
      ],
      [
        "General second-degree equation",
        [
          "Ax² + 2Hxy + By² + 2Gx + 2Fy + C = 0",
          "Represents pair of straight lines when ABC + 2FGH − AF² − BG² − CH² = 0",
          "For perpendicular pair through origin: a + b = 0",
          "For coincident lines: h² = ab"
        ]
      ]
    ]
  },
  {
    "part": "Part 1",
    "name": "Vectors",
    "color": "#9333ea",
    "topics": [
      [
        "Vector basics",
        [
          "For a = a₁i + a₂j + a₃k, |a| = √(a₁²+a₂²+a₃²)",
          "Unit vector along a: â = a/|a|",
          "a·b = |a||b| cos θ = a₁b₁+a₂b₂+a₃b₃",
          "a × b has magnitude |a||b| sin θ",
          "a·b = 0 for perpendicular vectors"
        ]
      ],
      [
        "Products and applications",
        [
          "a × b = determinant form |i j k; a₁ a₂ a₃; b₁ b₂ b₃|",
          "Area of parallelogram = |a × b|; triangle = ½|a × b|",
          "Scalar triple product = a·(b×c)",
          "Volume of parallelepiped = |a·(b×c)|",
          "Coplanar vectors iff a·(b×c) = 0",
          "Direction cosines l,m,n satisfy l² + m² + n² = 1"
        ]
      ]
    ]
  },
  {
    "part": "Part 1",
    "name": "Line and Plane",
    "color": "#7e22ce",
    "topics": [
      [
        "Straight line in 3D",
        [
          "Vector form: r = a + λb",
          "Cartesian form: (x−x₁)/l = (y−y₁)/m = (z−z₁)/n",
          "Through two points: r = a + λ(b−a)",
          "Angle between lines: cos θ = |b₁·b₂|/(|b₁||b₂|)"
        ]
      ],
      [
        "Plane",
        [
          "General plane: ax + by + cz + d = 0",
          "Vector plane: (r−a)·n = 0",
          "Through intercepts: x/a + y/b + z/c = 1",
          "Distance of (x₁,y₁,z₁) from plane = |ax₁+by₁+cz₁+d|/√(a²+b²+c²)",
          "Angle between planes: cos θ = |a₁a₂+b₁b₂+c₁c₂|/(√(a₁²+b₁²+c₁²)√(a₂²+b₂²+c₂²))",
          "Angle between line direction b and plane normal n: sin θ = |b·n|/(|b||n|)"
        ]
      ]
    ]
  },
  {
    "part": "Part 1",
    "name": "Linear Programming",
    "color": "#6d28d9",
    "topics": [
      [
        "LPP essentials",
        [
          "Objective function: Z = ax + by (maximise or minimise)",
          "Constraints are linear inequalities, together with non-negativity x ≥ 0, y ≥ 0",
          "Feasible region = common region satisfying all constraints",
          "Corner-point principle: optimum, when it exists and is bounded, occurs at a vertex of the feasible region",
          "Evaluate Z at each corner point to identify optimum"
        ]
      ]
    ]
  },
  {
    "part": "Part 2",
    "name": "Differentiation",
    "color": "#a78bfa",
    "topics": [
      [
        "Definition and standard derivatives",
        [
          "f′(x) = lim(h→0)[f(x+h)−f(x)]/h",
          "d(c)/dx = 0; d(xⁿ)/dx = nxⁿ⁻¹",
          "d(sin x)/dx = cos x; d(cos x)/dx = −sin x",
          "d(tan x)/dx = sec²x; d(cot x)/dx = −cosec²x",
          "d(sec x)/dx = sec x tan x; d(cosec x)/dx = −cosec x cot x",
          "d(eˣ)/dx = eˣ; d(aˣ)/dx = aˣ ln a",
          "d(ln x)/dx = 1/x; d(logₐx)/dx = 1/(x ln a)"
        ]
      ],
      [
        "Rules",
        [
          "(u ± v)′ = u′ ± v′",
          "(uv)′ = u′v + uv′",
          "(u/v)′ = (vu′−uv′)/v²",
          "Chain rule: dy/dx = (dy/du)(du/dx)",
          "If y = f(g(x)), y′ = f′(g(x))g′(x)",
          "Implicit: dy/dx = −Fₓ/Fᵧ for F(x,y)=0, when Fᵧ ≠ 0",
          "Parametric: dy/dx = (dy/dt)/(dx/dt)"
        ]
      ],
      [
        "Inverse and higher derivatives",
        [
          "If y=f⁻¹(x), dy/dx = 1/[f′(y)]",
          "Log differentiation: if y=u(x)ᵛ⁽ˣ⁾, ln y = v ln u",
          "Second derivative: d²y/dx² = d/dx(dy/dx)"
        ]
      ]
    ]
  },
  {
    "part": "Part 2",
    "name": "Applications of Derivatives",
    "color": "#c084fc",
    "topics": [
      [
        "Tangents and normals",
        [
          "Slope of tangent = dy/dx",
          "Tangent at (x₁,y₁): y−y₁ = m(x−x₁), m = (dy/dx)₍x₁₎",
          "Normal slope = −1/m (when m ≠ 0)",
          "Normal: y−y₁ = −(1/m)(x−x₁)"
        ]
      ],
      [
        "Monotonicity and extrema",
        [
          "f′(x) > 0 ⇒ increasing; f′(x) < 0 ⇒ decreasing",
          "Critical point: f′(c)=0 or derivative undefined",
          "If f′ changes + to − at c: local maximum; − to +: local minimum",
          "Second derivative test: f′(c)=0 and f″(c)<0 ⇒ local max; f″(c)>0 ⇒ local min"
        ]
      ],
      [
        "Approximation and theorems",
        [
          "Differential: dy = f′(x)dx; Δy ≈ dy for small dx",
          "Linear approximation: f(x+Δx) ≈ f(x)+f′(x)Δx",
          "Rolle: f(a)=f(b) ⇒ f′(c)=0 for some c∈(a,b) under theorem conditions",
          "Lagrange MVT: f′(c) = [f(b)−f(a)]/(b−a)"
        ]
      ]
    ]
  },
  {
    "part": "Part 2",
    "name": "Indefinite Integration",
    "color": "#8b5cf6",
    "topics": [
      [
        "Basic integrals",
        [
          "∫xⁿ dx = xⁿ⁺¹/(n+1)+C, n≠−1",
          "∫(1/x)dx = ln|x|+C",
          "∫eˣdx = eˣ+C; ∫aˣdx = aˣ/ln a + C",
          "∫sin x dx = −cos x+C; ∫cos x dx = sin x+C",
          "∫sec²x dx = tan x+C; ∫cosec²x dx = −cot x+C",
          "∫sec x tan x dx = sec x+C; ∫cosec x cot x dx = −cosec x+C",
          "∫dx/(1+x²)=tan⁻¹x+C; ∫dx/√(1−x²)=sin⁻¹x+C"
        ]
      ],
      [
        "Methods and identities",
        [
          "Substitution: ∫f(g(x))g′(x)dx = ∫f(u)du",
          "Integration by parts: ∫u dv = uv − ∫v du",
          "∫f′(x)/f(x) dx = ln|f(x)|+C",
          "∫dx/(a²+x²) = (1/a)tan⁻¹(x/a)+C (a>0)",
          "∫dx/√(a²−x²) = sin⁻¹(x/a)+C (a>0)"
        ]
      ]
    ]
  },
  {
    "part": "Part 2",
    "name": "Definite Integration",
    "color": "#9333ea",
    "topics": [
      [
        "Fundamental theorem and properties",
        [
          "If F′(x)=f(x), then ∫ₐᵇ f(x)dx = F(b)−F(a)",
          "∫ₐᵃ f(x)dx = 0; ∫ₐᵇ f(x)dx = −∫ᵦᵃ f(x)dx",
          "∫ₐᵇ [f(x)±g(x)]dx = ∫ₐᵇf(x)dx ± ∫ₐᵇg(x)dx",
          "∫ₐᵇ f(x)dx = ∫ₐᶜ f(x)dx + ∫ᶜᵇ f(x)dx",
          "∫₀ᵃ f(x)dx = ∫₀ᵃ f(a−x)dx",
          "∫₀ᵃ f(x)dx = ∫₀ᵃ [f(x)+f(a−x)]dx / 2"
        ]
      ],
      [
        "Symmetry",
        [
          "If f is even: ∫₋ₐᵃ f(x)dx = 2∫₀ᵃ f(x)dx",
          "If f is odd: ∫₋ₐᵃ f(x)dx = 0",
          "∫₀²ᵃ f(x)dx = ∫₀ᵃ [f(x)+f(2a−x)]dx"
        ]
      ]
    ]
  },
  {
    "part": "Part 2",
    "name": "Application of Definite Integration",
    "color": "#7e22ce",
    "topics": [
      [
        "Areas",
        [
          "Area under y=f(x) above x-axis from a to b: A = ∫ₐᵇ f(x)dx",
          "Geometric area between curve and x-axis: A = ∫ₐᵇ |f(x)|dx",
          "Area between y=f(x) and y=g(x): A = ∫ₐᵇ |f(x)−g(x)|dx",
          "Area using x as a function of y: A = ∫ᶜᵈ |x₁(y)−x₂(y)|dy",
          "Split the interval at intersection points or axis crossings when needed"
        ]
      ]
    ]
  },
  {
    "part": "Part 2",
    "name": "Differential Equations",
    "color": "#6d28d9",
    "topics": [
      [
        "Definitions and formation",
        [
          "Order = highest order derivative present",
          "Degree = power of highest order derivative after the equation is made polynomial in derivatives",
          "General solution contains arbitrary constants; particular solution is obtained by assigning constants"
        ]
      ],
      [
        "First-order equations",
        [
          "Variable separable: dy/dx = f(x)g(y) ⇒ ∫dy/g(y) = ∫f(x)dx + C",
          "Homogeneous form: dy/dx = F(y/x), put y=vx; then dy/dx = v + x(dv/dx)",
          "Linear equation: dy/dx + Py = Q",
          "Integrating factor (I.F.) = e^(∫P dx)",
          "Solution: y(I.F.) = ∫Q(I.F.)dx + C",
          "Growth/decay model: dN/dt = kN ⇒ N = N₀e^(kt)"
        ]
      ]
    ]
  },
  {
    "part": "Part 2",
    "name": "Probability Distributions",
    "color": "#a855f7",
    "topics": [
      [
        "Discrete random variable",
        [
          "Probability mass function: p(x)=P(X=x)",
          "p(x) ≥ 0 and Σp(x)=1",
          "Mean / expectation: E(X)=μ=Σx p(x)",
          "E(X²)=Σx²p(x)",
          "Variance: Var(X)=σ²=E(X²)−[E(X)]²",
          "Standard deviation: σ=√Var(X)"
        ]
      ],
      [
        "Continuous random variable",
        [
          "PDF f(x) ≥ 0 and ∫₋∞∞ f(x)dx=1",
          "P(a<X<b)=∫ₐᵇ f(x)dx",
          "CDF F(x)=P(X≤x)=∫₋∞ˣ f(t)dt",
          "E(X)=∫₋∞∞ x f(x)dx",
          "Var(X)=E(X²)−[E(X)]²"
        ]
      ]
    ]
  },
  {
    "part": "Part 2",
    "name": "Binomial Distribution",
    "color": "#a78bfa",
    "topics": [
      [
        "Binomial model",
        [
          "P(X=x)=ⁿCₓ pˣqⁿ⁻ˣ, x=0,1,…,n; q=1−p",
          "ⁿCₓ = n!/[x!(n−x)!]",
          "Mean: μ=np",
          "Variance: σ²=npq",
          "Standard deviation: σ=√(npq)",
          "E(X)=np; E(X²)=npq+n²p²",
          "P(X=0)=qⁿ; P(X=n)=pⁿ"
        ]
      ]
    ]
  }
];
