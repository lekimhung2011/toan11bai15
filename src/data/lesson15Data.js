// Bài 15: Giới hạn của dãy số — Toán 11 Kết nối tri thức (tr. 104–110)
// Dữ liệu tĩnh song ngữ Việt–Anh. Mọi chuỗi có {vi, en}. Công thức dùng LaTeX trong $...$ / $$...$$.
export const LESSON_15_DATA = {
  "meta": {
    "title": {
      "vi": "Bài 15: Giới hạn của dãy số",
      "en": "Lesson 15: Limits of Sequences"
    },
    "book": {
      "vi": "Toán 11 – Kết nối tri thức với cuộc sống, Chương V (Giới hạn. Hàm số liên tục), Bài 15 (trang 104–110)",
      "en": "Mathematics 11 – Kết nối tri thức với cuộc sống (Connecting Knowledge with Life), Chapter V (Limits. Continuous Functions), Lesson 15 (pages 104–110)"
    },
    "objectives": [
      {
        "vi": "Nhận biết khái niệm giới hạn của dãy số.",
        "en": "Recognise the idea of the limit of a sequence."
      },
      {
        "vi": "Giải thích một số giới hạn cơ bản.",
        "en": "Explain some basic limits."
      },
      {
        "vi": "Vận dụng các phép toán giới hạn để tìm giới hạn của một số dãy số đơn giản.",
        "en": "Use the limit operations to find the limits of some simple sequences."
      },
      {
        "vi": "Tính tổng của một cấp số nhân lùi vô hạn và vận dụng kết quả đó để giải quyết một số tình huống thực tiễn giả định hoặc liên quan đến thực tiễn.",
        "en": "Find the sum of an infinite geometric progression and use it in some hypothetical or real-life situations."
      }
    ],
    "opening": {
      "page": 104,
      "problem": {
        "vi": "Nghịch lí Zeno. Achilles (một nhân vật thần thoại Hy Lạp, được mô tả là có thể chạy nhanh như gió) đuổi theo một con rùa trên một đường thẳng. Vị trí xuất phát của Achilles là $A_1$, cách vị trí xuất phát $R_1$ của rùa một quãng đường có chiều dài là $a$ (H.5.1). Zeno lí luận rằng, mặc dù chạy nhanh hơn nhưng Achilles không bao giờ đuổi kịp rùa.\nThật vậy, trước tiên Achilles phải đến được vị trí $A_2=R_1$, và trong khoảng thời gian này, rùa đã di chuyển đến vị trí $R_2$. Sau đó, Achilles phải đến được vị trí $A_3=R_2$, lúc này rùa đã di chuyển đến vị trí $R_3$,… Cứ như vậy, Achilles không bao giờ đuổi kịp rùa.",
        "en": "Zeno's paradox. Achilles (a Greek mythological hero said to run as fast as the wind) chases a tortoise along a straight line. Achilles starts at $A_1$, a distance $a$ behind the tortoise's starting point $R_1$ (Fig. 5.1). Zeno argued that although Achilles runs faster, he can never catch the tortoise.\nIndeed, Achilles must first reach $A_2=R_1$, and during that time the tortoise has moved to $R_2$. Then Achilles must reach $A_3=R_2$, by which time the tortoise has moved to $R_3$, … and so on: Achilles never catches the tortoise."
      },
      "answerRef": "vd-app-2"
    }
  },
  "ui": {
    "appTitle": {
      "vi": "Trợ lý học tập · Giới hạn của dãy số",
      "en": "Study Assistant · Limits of Sequences"
    },
    "langToggle": {
      "vi": "EN",
      "en": "VI"
    },
    "langToggleAria": {
      "vi": "Chuyển sang English",
      "en": "Switch to Tiếng Việt"
    },
    "tabs": {
      "theory": {
        "vi": "Lý thuyết",
        "en": "Theory"
      },
      "lab": {
        "vi": "Phòng thí nghiệm",
        "en": "Limit Lab"
      },
      "sgk": {
        "vi": "SGK tương tác",
        "en": "Textbook"
      },
      "practice": {
        "vi": "Luyện tập",
        "en": "Practice"
      },
      "glossary": {
        "vi": "Từ vựng & phát âm",
        "en": "Glossary & Pronunciation"
      },
      "tutor": {
        "vi": "Gia sư AI",
        "en": "AI Tutor"
      }
    },
    "studyModes": {
      "label": {
        "vi": "Chế độ học",
        "en": "Study mode"
      },
      "basic": {
        "vi": "Cơ bản",
        "en": "Basic"
      },
      "standard": {
        "vi": "Chuẩn",
        "en": "Standard"
      },
      "advanced": {
        "vi": "Nâng cao",
        "en": "Advanced"
      }
    },
    "buttons": {
      "hint": {
        "vi": "Gợi ý từng bước",
        "en": "Step-by-step hint"
      },
      "nextHint": {
        "vi": "Gợi ý tiếp",
        "en": "Next hint"
      },
      "showSolution": {
        "vi": "Lời giải chi tiết",
        "en": "Full solution"
      },
      "hideSolution": {
        "vi": "Ẩn lời giải",
        "en": "Hide solution"
      },
      "check": {
        "vi": "Kiểm tra",
        "en": "Check"
      },
      "submit": {
        "vi": "Nộp bài",
        "en": "Submit"
      },
      "retry": {
        "vi": "Làm lại",
        "en": "Try again"
      },
      "next": {
        "vi": "Câu tiếp",
        "en": "Next"
      },
      "prev": {
        "vi": "Câu trước",
        "en": "Previous"
      },
      "listen": {
        "vi": "Nghe",
        "en": "Listen"
      },
      "slow": {
        "vi": "Nghe chậm",
        "en": "Slow"
      },
      "record": {
        "vi": "Đọc để kiểm tra",
        "en": "Read to check"
      },
      "stop": {
        "vi": "Dừng",
        "en": "Stop"
      },
      "true": {
        "vi": "Đúng",
        "en": "True"
      },
      "false": {
        "vi": "Sai",
        "en": "False"
      },
      "search": {
        "vi": "Tìm từ…",
        "en": "Search a term…"
      },
      "markDone": {
        "vi": "Đánh dấu đã làm",
        "en": "Mark as done"
      },
      "stuck": {
        "vi": "Em chưa hiểu chỗ này",
        "en": "I'm stuck here"
      }
    },
    "labels": {
      "problem": {
        "vi": "Đề bài",
        "en": "Problem"
      },
      "hint": {
        "vi": "Gợi ý",
        "en": "Hint"
      },
      "solution": {
        "vi": "Lời giải",
        "en": "Solution"
      },
      "plain": {
        "vi": "Hiểu nhanh",
        "en": "In plain words"
      },
      "pitfall": {
        "vi": "Bẫy hay gặp",
        "en": "Common trap"
      },
      "method": {
        "vi": "Mẹo giải",
        "en": "Method tip"
      },
      "page": {
        "vi": "Trang",
        "en": "Page"
      },
      "level": {
        "vi": "Mức độ",
        "en": "Level"
      },
      "score": {
        "vi": "Điểm",
        "en": "Score"
      },
      "correct": {
        "vi": "Chính xác!",
        "en": "Correct!"
      },
      "incorrect": {
        "vi": "Chưa đúng",
        "en": "Not quite"
      },
      "yourAnswer": {
        "vi": "Đáp án của em",
        "en": "Your answer"
      },
      "enterNumber": {
        "vi": "Nhập số (vd: -1, 0,25 hoặc 1/4)",
        "en": "Enter a number (e.g. -1, 0.25 or 1/4)"
      },
      "partI": {
        "vi": "Phần I. Trắc nghiệm nhiều lựa chọn",
        "en": "Part I. Multiple choice"
      },
      "partII": {
        "vi": "Phần II. Trắc nghiệm đúng / sai",
        "en": "Part II. True / False"
      },
      "partIII": {
        "vi": "Phần III. Trả lời ngắn",
        "en": "Part III. Short answer"
      },
      "ipa": {
        "vi": "Phiên âm IPA",
        "en": "IPA"
      },
      "viSound": {
        "vi": "Đọc bồi gần đúng",
        "en": "Approximate Vietnamese spelling"
      },
      "meaning": {
        "vi": "Nghĩa tiếng Việt",
        "en": "Vietnamese meaning"
      },
      "example": {
        "vi": "Ví dụ",
        "en": "Example"
      },
      "yourReading": {
        "vi": "Em đã đọc",
        "en": "You said"
      },
      "match": {
        "vi": "Độ khớp",
        "en": "Match"
      },
      "mathReading": {
        "vi": "Cách đọc kí hiệu toán",
        "en": "How to read math symbols"
      },
      "sentences": {
        "vi": "Câu mẫu để luyện đọc",
        "en": "Sentences to practise"
      },
      "tryAgain": {
        "vi": "Thử đọc lại nhé!",
        "en": "Try reading it again!"
      },
      "greatJob": {
        "vi": "Đọc rất tốt!",
        "en": "Great reading!"
      }
    },
    "messages": {
      "speechSynthesisMissing": {
        "vi": "Trình duyệt này chưa hỗ trợ đọc thành tiếng. Hãy thử Chrome, Edge hoặc Safari.",
        "en": "This browser cannot read text aloud. Try Chrome, Edge or Safari."
      },
      "speechRecognitionMissing": {
        "vi": "Trình duyệt này chưa hỗ trợ nhận diện giọng nói. Hãy dùng Chrome hoặc Edge và cho phép micro.",
        "en": "This browser does not support speech recognition. Use Chrome or Edge and allow the microphone."
      },
      "micDenied": {
        "vi": "Chưa được phép dùng micro. Hãy bật quyền micro cho trang này.",
        "en": "Microphone access was denied. Please allow the microphone for this page."
      },
      "listening": {
        "vi": "Đang nghe… hãy đọc to câu trên.",
        "en": "Listening… read the text above aloud."
      }
    }
  },
  "sections": [
    {
      "id": "sec-1a",
      "title": {
        "vi": "1a. Dãy số có giới hạn là 0",
        "en": "1a. Sequences with limit 0"
      },
      "pages": "105",
      "plain": {
        "vi": "Dãy số có giới hạn $0$ nghĩa là: đi càng xa trong dãy, các số hạng càng \"dính sát\" số $0$; muốn gần $0$ đến đâu cũng được, miễn là đi đủ xa.",
        "en": "A sequence has limit $0$ means: the further you go along the sequence, the closer the terms \"stick\" to $0$; you can get as close to $0$ as you like, provided you go far enough."
      },
      "theory": [
        {
          "kind": "def",
          "title": {
            "vi": "Định nghĩa: giới hạn là 0",
            "en": "Definition: limit $0$"
          },
          "body": {
            "vi": "Ta nói dãy số $(u_n)$ có giới hạn là $0$ khi $n$ dần tới dương vô cực, nếu $|u_n|$ có thể nhỏ hơn một số dương bé tuỳ ý, kể từ một số hạng nào đó trở đi, kí hiệu $\\lim_{n\\to+\\infty}u_n=0$ hay $u_n\\to0$ khi $n\\to+\\infty$.",
            "en": "We say the sequence $(u_n)$ has limit $0$ as $n$ tends to positive infinity if $|u_n|$ can be made smaller than any given positive number, from some term onwards. We write $\\lim_{n\\to+\\infty}u_n=0$ or $u_n\\to0$ as $n\\to+\\infty$."
          }
        },
        {
          "kind": "formula",
          "title": {
            "vi": "Chú ý: ba kết quả cơ bản",
            "en": "Remark: three basic results"
          },
          "body": {
            "vi": "• $\\lim_{n\\to+\\infty}\\dfrac1{n^k}=0$ với $k$ là một số nguyên dương;\n• $\\lim_{n\\to+\\infty}q^n=0$ nếu $|q|<1$;\n• Nếu $|u_n|\\le v_n$ với mọi $n\\ge1$ và $\\lim_{n\\to+\\infty}v_n=0$ thì $\\lim_{n\\to+\\infty}u_n=0$.",
            "en": "• $\\lim_{n\\to+\\infty}\\dfrac1{n^k}=0$ for a positive integer $k$;\n• $\\lim_{n\\to+\\infty}q^n=0$ if $|q|<1$;\n• If $|u_n|\\le v_n$ for all $n\\ge1$ and $\\lim_{n\\to+\\infty}v_n=0$ then $\\lim_{n\\to+\\infty}u_n=0$."
          }
        }
      ],
      "method": {
        "vi": "Để chứng minh $\\lim u_n=0$: tính $|u_n|$, rồi (1) nhận ra dạng $\\dfrac1{n^k}$ hoặc $q^n$ với $|q|<1$, hoặc (2) kẹp $|u_n|$ giữa $0$ và một dãy quen thuộc có giới hạn $0$.",
        "en": "To prove $\\lim u_n=0$: compute $|u_n|$, then (1) recognise the form $\\dfrac1{n^k}$ or $q^n$ with $|q|<1$, or (2) squeeze $|u_n|$ below a familiar sequence with limit $0$."
      },
      "pitfall": {
        "vi": "Bẫy hay gặp: dãy đan dấu như $\\dfrac{(-1)^n}{n}$ vẫn có giới hạn $0$ vì chỉ cần $|u_n|$ nhỏ dần; còn $q^n$ chỉ dần về $0$ khi $|q|<1$ (với $q=-1$ hoặc $q=1$ thì không).",
        "en": "Common trap: alternating sequences such as $\\dfrac{(-1)^n}{n}$ still have limit $0$ because only $|u_n|$ has to shrink; and $q^n\\to0$ only when $|q|<1$ (not for $q=-1$ or $q=1$)."
      },
      "exampleIds": [
        "hd-1",
        "vd-1",
        "lt-1",
        "vd-app-1"
      ]
    },
    {
      "id": "sec-1b",
      "title": {
        "vi": "1b. Dãy số có giới hạn hữu hạn a",
        "en": "1b. Sequences with a finite limit a"
      },
      "pages": "105–106",
      "plain": {
        "vi": "Dãy $(u_n)$ có giới hạn $a$ khi \"khoảng cách\" $|u_n-a|$ tiến về $0$. Nói cách khác: bớt đi $a$ rồi xem dãy mới có dần về $0$ không.",
        "en": "A sequence $(u_n)$ has limit $a$ when the \"distance\" $|u_n-a|$ tends to $0$. In other words: subtract $a$ and check whether the new sequence tends to $0$."
      },
      "theory": [
        {
          "kind": "def",
          "title": {
            "vi": "Định nghĩa: giới hạn là số thực a",
            "en": "Definition: limit equal to a real number $a$"
          },
          "body": {
            "vi": "Ta nói dãy số $(u_n)$ có giới hạn là số thực $a$ khi $n$ dần tới dương vô cực nếu $\\lim_{n\\to+\\infty}(u_n-a)=0$, kí hiệu $\\lim_{n\\to+\\infty}u_n=a$ hay $u_n\\to a$ khi $n\\to+\\infty$.",
            "en": "We say the sequence $(u_n)$ has limit the real number $a$ as $n$ tends to positive infinity if $\\lim_{n\\to+\\infty}(u_n-a)=0$. We write $\\lim_{n\\to+\\infty}u_n=a$ or $u_n\\to a$ as $n\\to+\\infty$."
          }
        },
        {
          "kind": "rule",
          "title": {
            "vi": "Điều kiện tương đương",
            "en": "Equivalent condition"
          },
          "body": {
            "vi": "$\\lim_{n\\to+\\infty}u_n=a$ khi và chỉ khi $\\lim_{n\\to+\\infty}(u_n-a)=0$.",
            "en": "$\\lim_{n\\to+\\infty}u_n=a$ if and only if $\\lim_{n\\to+\\infty}(u_n-a)=0$."
          }
        },
        {
          "kind": "note",
          "title": {
            "vi": "Chú ý: dãy hằng",
            "en": "Remark: constant sequences"
          },
          "body": {
            "vi": "Nếu $u_n=c$ ($c$ là hằng số) thì $\\lim_{n\\to+\\infty}u_n=c$.",
            "en": "If $u_n=c$ ($c$ a constant) then $\\lim_{n\\to+\\infty}u_n=c$."
          }
        }
      ],
      "method": {
        "vi": "Muốn chứng minh $\\lim u_n=a$: tính $u_n-a$, rút gọn (thường ra dạng $\\dfrac1n$, $\\dfrac{c}{2^n}$, …) rồi chỉ ra $u_n-a\\to0$.",
        "en": "To prove $\\lim u_n=a$: compute $u_n-a$, simplify (it often becomes $\\dfrac1n$, $\\dfrac{c}{2^n}$, …) and show $u_n-a\\to0$."
      },
      "pitfall": {
        "vi": "Bẫy hay gặp: chỉ thấy các số hạng \"gần\" $a$ ở vài số hạng đầu thì chưa đủ; phải chứng minh $u_n-a\\to0$ khi $n\\to+\\infty$.",
        "en": "Common trap: seeing the first few terms near $a$ is not enough; you must prove $u_n-a\\to0$ as $n\\to+\\infty$."
      },
      "exampleIds": [
        "hd-2",
        "vd-2",
        "lt-2"
      ]
    },
    {
      "id": "sec-2",
      "title": {
        "vi": "2. Định lí về giới hạn hữu hạn của dãy số",
        "en": "2. Theorems on finite limits of sequences"
      },
      "pages": "106–107",
      "plain": {
        "vi": "Có thể \"tách\" giới hạn qua các phép $+$, $-$, $\\times$, $\\div$ (với phép chia: mẫu có giới hạn khác $0$). Vì thế ta tính giới hạn của biểu thức phức tạp từ các giới hạn quen thuộc.",
        "en": "Limits can be \"split\" across $+$, $-$, $\\times$, $\\div$ (for division: the denominator must have a non-zero limit). So we can find the limit of a complicated expression from familiar limits."
      },
      "theory": [
        {
          "kind": "rule",
          "title": {
            "vi": "Quy tắc tính giới hạn (a)",
            "en": "Limit laws (a)"
          },
          "body": {
            "vi": "Nếu $\\lim_{n\\to+\\infty}u_n=a$ và $\\lim_{n\\to+\\infty}v_n=b$ thì\n$\\lim_{n\\to+\\infty}(u_n+v_n)=a+b$; $\\lim_{n\\to+\\infty}(u_n-v_n)=a-b$;\n$\\lim_{n\\to+\\infty}(u_n\\cdot v_n)=a\\cdot b$; $\\lim_{n\\to+\\infty}\\dfrac{u_n}{v_n}=\\dfrac ab$ (nếu $b\\ne0$).",
            "en": "If $\\lim_{n\\to+\\infty}u_n=a$ and $\\lim_{n\\to+\\infty}v_n=b$ then\n$\\lim_{n\\to+\\infty}(u_n+v_n)=a+b$; $\\lim_{n\\to+\\infty}(u_n-v_n)=a-b$;\n$\\lim_{n\\to+\\infty}(u_n\\cdot v_n)=a\\cdot b$; $\\lim_{n\\to+\\infty}\\dfrac{u_n}{v_n}=\\dfrac ab$ (if $b\\ne0$)."
          }
        },
        {
          "kind": "rule",
          "title": {
            "vi": "Quy tắc tính giới hạn (b)",
            "en": "Limit laws (b)"
          },
          "body": {
            "vi": "Nếu $u_n\\ge0$ với mọi $n$ và $\\lim_{n\\to+\\infty}u_n=a$ thì $a\\ge0$ và $\\lim_{n\\to+\\infty}\\sqrt{u_n}=\\sqrt a$.",
            "en": "If $u_n\\ge0$ for all $n$ and $\\lim_{n\\to+\\infty}u_n=a$ then $a\\ge0$ and $\\lim_{n\\to+\\infty}\\sqrt{u_n}=\\sqrt a$."
          }
        }
      ],
      "method": {
        "vi": "Với dãy dạng phân thức, chia cả tử thức và mẫu thức cho luỹ thừa cao nhất của $n$, rồi áp dụng các quy tắc tính giới hạn (Ví dụ 3). Với căn thức, đưa $n$ vào trong căn (với $n>0$ thì $n=\\sqrt{n^2}$).",
        "en": "For a fraction-type sequence, divide numerator and denominator by the highest power of $n$ and then apply the limit laws (Example 3). With square roots, bring $n$ inside the root (for $n>0$, $n=\\sqrt{n^2}$)."
      },
      "pitfall": {
        "vi": "Bẫy hay gặp: áp dụng quy tắc thương khi giới hạn của mẫu bằng $0$, hoặc tách giới hạn của từng phần khi từng phần không có giới hạn hữu hạn (ví dụ $\\dfrac{n^2+n+1}{2n^2-1}$: tử và mẫu đều $\\to+\\infty$, phải chia cho $n^2$ trước).",
        "en": "Common trap: using the quotient rule when the denominator tends to $0$, or splitting limits when the parts have no finite limit (for $\\dfrac{n^2+n+1}{2n^2-1}$ both parts $\\to+\\infty$, so divide by $n^2$ first)."
      },
      "exampleIds": [
        "hd-3",
        "vd-3",
        "lt-3",
        "bt-5-1",
        "bt-5-2"
      ]
    },
    {
      "id": "sec-3",
      "title": {
        "vi": "3. Tổng của cấp số nhân lùi vô hạn",
        "en": "3. Sum of an infinite geometric progression"
      },
      "pages": "107–108",
      "plain": {
        "vi": "Cộng vô hạn các số hạng nhỏ dần theo tỉ lệ cố định $q$ (với $|q|<1$) vẫn có thể cho một số hữu hạn: $S=\\dfrac{u_1}{1-q}$. Đây là chìa khoá giải nghịch lí Zeno và đổi số thập phân vô hạn tuần hoàn ra phân số.",
        "en": "Adding infinitely many terms that shrink by a fixed ratio $q$ (with $|q|<1$) can still give a finite number: $S=\\dfrac{u_1}{1-q}$. This is the key to Zeno's paradox and to turning repeating decimals into fractions."
      },
      "theory": [
        {
          "kind": "def",
          "title": {
            "vi": "Cấp số nhân lùi vô hạn",
            "en": "Infinite geometric progression"
          },
          "body": {
            "vi": "Cấp số nhân vô hạn $(u_n)$ có công bội $q$ với $|q|<1$ được gọi là cấp số nhân lùi vô hạn.",
            "en": "An infinite geometric progression $(u_n)$ with common ratio $q$ and $|q|<1$ is called an infinitely decreasing geometric progression."
          }
        },
        {
          "kind": "rule",
          "title": {
            "vi": "Tổng của cấp số nhân lùi vô hạn",
            "en": "Sum of the progression"
          },
          "body": {
            "vi": "Cho cấp số nhân lùi vô hạn $(u_n)$ với công bội $q$. Khi đó $S_n=u_1+u_2+\\dots+u_n=\\dfrac{u_1(1-q^n)}{1-q}$. Vì $|q|<1$ nên $q^n\\to0$, do đó $\\lim_{n\\to+\\infty}S_n=\\dfrac{u_1}{1-q}$.\nGiới hạn này được gọi là tổng của cấp số nhân lùi vô hạn $(u_n)$, kí hiệu $S=u_1+u_2+\\dots+u_n+\\dots$ Như vậy\n$$S=\\dfrac{u_1}{1-q}\\quad(|q|<1).$$",
            "en": "Let $(u_n)$ be an infinitely decreasing geometric progression with common ratio $q$. Then $S_n=u_1+u_2+\\dots+u_n=\\dfrac{u_1(1-q^n)}{1-q}$. Since $|q|<1$, $q^n\\to0$, hence $\\lim_{n\\to+\\infty}S_n=\\dfrac{u_1}{1-q}$.\nThis limit is called the sum of the infinite geometric progression $(u_n)$, written $S=u_1+u_2+\\dots+u_n+\\dots$ Thus\n$$S=\\dfrac{u_1}{1-q}\\quad(|q|<1).$$"
          }
        }
      ],
      "method": {
        "vi": "Quy trình: (1) nhận ra các số hạng lập thành cấp số nhân; (2) xác định $u_1$ và $q=\\dfrac{u_2}{u_1}$; (3) kiểm tra $|q|<1$; (4) dùng $S=\\dfrac{u_1}{1-q}$. Đổi số thập phân tuần hoàn: tách thành $\\text{phần nguyên}+u_1+u_1q+\\dots$ rồi áp dụng công thức.",
        "en": "Routine: (1) recognise that the terms form a geometric progression; (2) find $u_1$ and $q=\\dfrac{u_2}{u_1}$; (3) check $|q|<1$; (4) apply $S=\\dfrac{u_1}{1-q}$. For repeating decimals: split into $\\text{integer part}+u_1+u_1q+\\dots$ and apply the formula."
      },
      "pitfall": {
        "vi": "Bẫy hay gặp: dùng công thức khi $|q|\\ge1$ (khi đó không có tổng hữu hạn); nhầm dấu của $q$ ở chuỗi đan dấu như $1-\\dfrac12+\\dfrac14-\\dots$ (ở đó $q=-\\dfrac12$).",
        "en": "Common trap: using the formula when $|q|\\ge1$ (then there is no finite sum); getting the sign of $q$ wrong in alternating series like $1-\\dfrac12+\\dfrac14-\\dots$ (there $q=-\\dfrac12$)."
      },
      "exampleIds": [
        "hd-4",
        "vd-4",
        "vd-5",
        "lt-4",
        "vd-app-2",
        "bt-5-4",
        "bt-5-5",
        "bt-5-6"
      ]
    },
    {
      "id": "sec-4",
      "title": {
        "vi": "4. Giới hạn vô cực của dãy số",
        "en": "4. Infinite limits of sequences"
      },
      "pages": "108–109",
      "plain": {
        "vi": "Dãy có giới hạn $+\\infty$ nghĩa là các số hạng lớn lên vượt mọi con số cho trước, kể từ một số hạng nào đó. $+\\infty$ chỉ là cách nói \"lớn vô hạn\", không phải là số thực.",
        "en": "A sequence has limit $+\\infty$ when its terms eventually exceed every given number. $+\\infty$ is only a way of saying \"grows without bound\", not a real number."
      },
      "theory": [
        {
          "kind": "def",
          "title": {
            "vi": "Giới hạn $+\\infty$ và $-\\infty$",
            "en": "Limits $+\\infty$ and $-\\infty$"
          },
          "body": {
            "vi": "• Dãy số $(u_n)$ được gọi là có giới hạn $+\\infty$ khi $n\\to+\\infty$ nếu $u_n$ có thể lớn hơn một số dương bất kì, kể từ một số hạng nào đó trở đi, kí hiệu $\\lim_{n\\to+\\infty}u_n=+\\infty$ hay $u_n\\to+\\infty$ khi $n\\to+\\infty$.\n• Dãy số $(u_n)$ được gọi là có giới hạn $-\\infty$ khi $n\\to+\\infty$ nếu $\\lim_{n\\to+\\infty}(-u_n)=+\\infty$, kí hiệu $\\lim_{n\\to+\\infty}u_n=-\\infty$ hay $u_n\\to-\\infty$ khi $n\\to+\\infty$.",
            "en": "• A sequence $(u_n)$ has limit $+\\infty$ as $n\\to+\\infty$ if $u_n$ can be made larger than any positive number, from some term onwards. We write $\\lim_{n\\to+\\infty}u_n=+\\infty$ or $u_n\\to+\\infty$ as $n\\to+\\infty$.\n• A sequence $(u_n)$ has limit $-\\infty$ as $n\\to+\\infty$ if $\\lim_{n\\to+\\infty}(-u_n)=+\\infty$. We write $\\lim_{n\\to+\\infty}u_n=-\\infty$ or $u_n\\to-\\infty$ as $n\\to+\\infty$."
          }
        },
        {
          "kind": "formula",
          "title": {
            "vi": "Một số giới hạn đặc biệt",
            "en": "Some special limits"
          },
          "body": {
            "vi": "$\\lim_{n\\to+\\infty}n^k=+\\infty$, với $k$ là số nguyên dương;\n$\\lim_{n\\to+\\infty}q^n=+\\infty$, với $q>1$.",
            "en": "$\\lim_{n\\to+\\infty}n^k=+\\infty$ for a positive integer $k$;\n$\\lim_{n\\to+\\infty}q^n=+\\infty$ for $q>1$."
          }
        },
        {
          "kind": "rule",
          "title": {
            "vi": "Quy tắc liên quan đến giới hạn vô cực",
            "en": "Rules involving infinite limits"
          },
          "body": {
            "vi": "• Nếu $\\lim u_n=a$ và $\\lim v_n=+\\infty$ (hoặc $\\lim v_n=-\\infty$) thì $\\lim\\dfrac{u_n}{v_n}=0$.\n• Nếu $\\lim u_n=a>0$, $\\lim v_n=0$ và $v_n>0$ với mọi $n$ thì $\\lim\\dfrac{u_n}{v_n}=+\\infty$.\n• Nếu $\\lim u_n=+\\infty$ và $\\lim v_n=a>0$ thì $\\lim u_nv_n=+\\infty$.",
            "en": "• If $\\lim u_n=a$ and $\\lim v_n=+\\infty$ (or $\\lim v_n=-\\infty$) then $\\lim\\dfrac{u_n}{v_n}=0$.\n• If $\\lim u_n=a>0$, $\\lim v_n=0$ and $v_n>0$ for all $n$ then $\\lim\\dfrac{u_n}{v_n}=+\\infty$.\n• If $\\lim u_n=+\\infty$ and $\\lim v_n=a>0$ then $\\lim u_nv_n=+\\infty$."
          }
        }
      ],
      "method": {
        "vi": "Với hiệu hai dãy cùng $\\to+\\infty$ như $n^2-2n$ hay $n-\\sqrt n$: đặt luỹ thừa cao nhất làm thừa số chung (ví dụ $n^2\\left(1-\\dfrac2n\\right)$), rồi dùng quy tắc tích.",
        "en": "For a difference of two sequences that both $\\to+\\infty$, like $n^2-2n$ or $n-\\sqrt n$: factor out the highest power (e.g. $n^2\\left(1-\\dfrac2n\\right)$) and use the product rule."
      },
      "pitfall": {
        "vi": "Bẫy hay gặp: viết \"$+\\infty-\\infty=0$\". Hiệu hai dãy cùng dần tới $+\\infty$ có thể ra bất kì kết quả nào (ví dụ $n^2-2n\\to+\\infty$ nhưng $\\sqrt{n^2+2n}-n\\to1$), nên phải biến đổi trước.",
        "en": "Common trap: writing \"$+\\infty-\\infty=0$\". The difference of two sequences both tending to $+\\infty$ can have any outcome (e.g. $n^2-2n\\to+\\infty$ but $\\sqrt{n^2+2n}-n\\to1$), so transform first."
      },
      "exampleIds": [
        "hd-5",
        "vd-6",
        "lt-5",
        "bt-5-3"
      ]
    }
  ],
  "extras": [
    {
      "id": "extra-fibonacci",
      "page": 110,
      "title": {
        "vi": "Em có biết? Dãy số Fibonacci và tỉ lệ vàng",
        "en": "Did you know? The Fibonacci sequence and the golden ratio"
      },
      "body": {
        "vi": "Dãy Fibonacci cho bởi hệ thức truy hồi $u_1=u_2=1$, $u_n=u_{n-1}+u_{n-2}$ với $n>2$. Chia cả hai vế cho $u_{n-1}$ và đặt $v_n=\\dfrac{u_n}{u_{n-1}}$, ta có $v_n=1+\\dfrac1{v_{n-1}}$.\nDãy $(v_n)$ có giới hạn là một số dương $r$ thoả mãn phương trình $r=1+\\dfrac1r$, hay tương đương $r^2-r-1=0$. Giải phương trình này ta được $r=\\dfrac{1+\\sqrt5}{2}$.\nĐây chính là tỉ lệ vàng (golden ratio) được sử dụng trong kiến trúc, hội hoạ, tôn giáo, … Dãy Fibonacci và tỉ lệ vàng cũng xuất hiện nhiều trong thế giới tự nhiên.",
        "en": "The Fibonacci sequence is given by the recurrence $u_1=u_2=1$, $u_n=u_{n-1}+u_{n-2}$ for $n>2$. Divide both sides by $u_{n-1}$ and let $v_n=\\dfrac{u_n}{u_{n-1}}$; then $v_n=1+\\dfrac1{v_{n-1}}$.\nThe sequence $(v_n)$ has a positive limit $r$ satisfying $r=1+\\dfrac1r$, i.e. $r^2-r-1=0$. Solving gives $r=\\dfrac{1+\\sqrt5}{2}$.\nThis is the golden ratio, used in architecture, painting, religion, … The Fibonacci sequence and the golden ratio also appear widely in nature."
      }
    },
    {
      "id": "extra-logistic",
      "page": 110,
      "title": {
        "vi": "Em có biết? Dãy số logistic",
        "en": "Did you know? The logistic sequence"
      },
      "body": {
        "vi": "Trong sinh thái học, người ta sử dụng dãy $(p_n)$ cho bởi công thức truy hồi $p_{n+1}=kp_n(1-p_n)$ để mô phỏng hệ sinh thái của một loài, trong đó $p_n$ là tỉ lệ giữa số lượng cá thể theo thời gian và sức chứa của môi trường, $k$ là hệ số phụ thuộc đặc điểm của loài và điều kiện môi trường. Dãy số này được gọi là dãy logistic, do nhà sinh học Robert May đưa ra năm 1976.\nTuỳ thuộc hệ số $k$ và giá trị ban đầu $p_0$, ta có thể dự đoán sự thay đổi của hệ trong tương lai. Đặc biệt, trong trường hợp dãy $(p_n)$ có giới hạn là một số dương, ta nói hệ sinh thái của loài là ổn định. (Theo Stewart, Calculus, Nhà xuất bản Cengage Learning)",
        "en": "In ecology, the sequence $(p_n)$ given by the recurrence $p_{n+1}=kp_n(1-p_n)$ is used to model the population of a species, where $p_n$ is the ratio between the population over time and the carrying capacity of the environment, and $k$ is a coefficient depending on the species and the environment. This sequence is called the logistic sequence, introduced by the biologist Robert May in 1976.\nDepending on $k$ and the initial value $p_0$, we can predict how the system changes in the future. In particular, when $(p_n)$ has a positive limit, we say the species' ecosystem is stable. (After Stewart, Calculus, Cengage Learning)"
      }
    }
  ],
  "sgk": [
    {
      "id": "hd-1",
      "name": {
        "vi": "HĐ1",
        "en": "Activity 1"
      },
      "page": 105,
      "kind": "activity",
      "problem": {
        "vi": "Nhận biết dãy số có giới hạn là $0$. Cho dãy số $(u_n)$ với $u_n=\\dfrac{(-1)^n}{n}$.\na) Biểu diễn năm số hạng đầu của dãy số này trên trục số.\nb) Bắt đầu từ số hạng nào của dãy, khoảng cách từ $u_n$ đến $0$ nhỏ hơn $0{,}01$?",
        "en": "Recognising a sequence with limit $0$. Let $u_n=\\dfrac{(-1)^n}{n}$.\na) Mark the first five terms of this sequence on a number line.\nb) From which term onwards is the distance from $u_n$ to $0$ smaller than $0.01$?"
      },
      "hints": [
        {
          "vi": "Câu a: thay $n=1,2,3,4,5$.",
          "en": "Part a: substitute $n=1,2,3,4,5$."
        },
        {
          "vi": "Câu b: khoảng cách từ $u_n$ đến $0$ là $|u_n|=\\dfrac1n$. Giải $\\dfrac1n<0{,}01$.",
          "en": "Part b: the distance from $u_n$ to $0$ is $|u_n|=\\dfrac1n$. Solve $\\dfrac1n<0.01$."
        }
      ],
      "solution": {
        "vi": "a) $u_1=-1$, $u_2=\\dfrac12$, $u_3=-\\dfrac13$, $u_4=\\dfrac14$, $u_5=-\\dfrac15$: các điểm nằm hai phía của $0$ và dần sát $0$.\nb) Khoảng cách từ $u_n$ đến $0$ là $|u_n|=\\dfrac1n$. Ta cần $\\dfrac1n<0{,}01\\iff n>100$. Vậy từ số hạng thứ $101$ trở đi, khoảng cách từ $u_n$ đến $0$ nhỏ hơn $0{,}01$.",
        "en": "a) $u_1=-1$, $u_2=\\dfrac12$, $u_3=-\\dfrac13$, $u_4=\\dfrac14$, $u_5=-\\dfrac15$: the points lie on both sides of $0$ and get closer to $0$.\nb) The distance from $u_n$ to $0$ is $|u_n|=\\dfrac1n$. We need $\\dfrac1n<0.01\\iff n>100$. So from the $101$st term onwards the distance from $u_n$ to $0$ is less than $0.01$."
      },
      "figure": {
        "id": "fig-hd1",
        "kind": "sequence-plot",
        "expr": "(-1)^n / n",
        "nMin": 1,
        "nMax": 30,
        "limit": 0,
        "caption": {
          "vi": "Các số hạng $u_n=\\dfrac{(-1)^n}{n}$ dao động hai phía của $0$ và dần về $0$",
          "en": "The terms $u_n=\\dfrac{(-1)^n}{n}$ swing on both sides of $0$ and approach $0$"
        }
      }
    },
    {
      "id": "vd-1",
      "name": {
        "vi": "Ví dụ 1",
        "en": "Example 1"
      },
      "page": 105,
      "kind": "example",
      "problem": {
        "vi": "Xét dãy số $(u_n)$ với $u_n=\\dfrac1{n^2}$. Giải thích vì sao dãy số này có giới hạn là $0$.",
        "en": "Consider the sequence $(u_n)$ with $u_n=\\dfrac1{n^2}$. Explain why this sequence has limit $0$."
      },
      "hints": [
        {
          "vi": "Xét $|u_n|=\\dfrac1{n^2}$: nó có thể nhỏ hơn một số dương bé tuỳ ý khi $n$ đủ lớn không?",
          "en": "Look at $|u_n|=\\dfrac1{n^2}$: can it be made smaller than any small positive number once $n$ is large enough?"
        },
        {
          "vi": "Thử với số dương cụ thể, chẳng hạn $0{,}0001$.",
          "en": "Try a specific positive number such as $0.0001$."
        }
      ],
      "solution": {
        "vi": "Dãy số này có giới hạn là $0$, bởi vì $|u_n|=\\dfrac1{n^2}$ có thể nhỏ hơn một số dương bé tuỳ ý khi $n$ đủ lớn.\nChẳng hạn, để $|u_n|<0{,}0001$ tức là $\\dfrac1{n^2}<\\dfrac1{10\\,000}$, ta cần $n^2>10\\,000$ hay $n>100$. Như vậy, các số hạng của dãy kể từ số hạng thứ $101$ đều có giá trị tuyệt đối nhỏ hơn $0{,}0001$.",
        "en": "This sequence has limit $0$ because $|u_n|=\\dfrac1{n^2}$ can be made smaller than any small positive number when $n$ is large enough.\nFor instance, for $|u_n|<0.0001$, i.e. $\\dfrac1{n^2}<\\dfrac1{10{,}000}$, we need $n^2>10{,}000$, i.e. $n>100$. So all terms from the $101$st onwards have absolute value less than $0.0001$."
      }
    },
    {
      "id": "lt-1",
      "name": {
        "vi": "Luyện tập 1",
        "en": "Practice 1"
      },
      "page": 105,
      "kind": "practice",
      "problem": {
        "vi": "Chứng minh rằng $\\lim_{n\\to+\\infty}\\dfrac{(-1)^{n-1}}{3^n}=0$.",
        "en": "Prove that $\\lim_{n\\to+\\infty}\\dfrac{(-1)^{n-1}}{3^n}=0$."
      },
      "hints": [
        {
          "vi": "Tính $|u_n|$ — dấu $(-1)^{n-1}$ biến mất.",
          "en": "Compute $|u_n|$ — the sign $(-1)^{n-1}$ disappears."
        },
        {
          "vi": "Viết $|u_n|=\\left(\\dfrac13\\right)^n$ và dùng kết quả $\\lim q^n=0$ khi $|q|<1$.",
          "en": "Write $|u_n|=\\left(\\dfrac13\\right)^n$ and use $\\lim q^n=0$ when $|q|<1$."
        }
      ],
      "solution": {
        "vi": "Đặt $u_n=\\dfrac{(-1)^{n-1}}{3^n}$. Ta có $|u_n|=\\dfrac1{3^n}=\\left(\\dfrac13\\right)^n$.\nVì $q=\\dfrac13$ thoả $|q|<1$ nên $\\lim_{n\\to+\\infty}\\left(\\dfrac13\\right)^n=0$, tức $|u_n|$ có giới hạn $0$. Vậy $\\lim_{n\\to+\\infty}u_n=0$.",
        "en": "Let $u_n=\\dfrac{(-1)^{n-1}}{3^n}$. Then $|u_n|=\\dfrac1{3^n}=\\left(\\dfrac13\\right)^n$.\nSince $q=\\dfrac13$ satisfies $|q|<1$, $\\lim_{n\\to+\\infty}\\left(\\dfrac13\\right)^n=0$, i.e. $|u_n|$ has limit $0$. Hence $\\lim_{n\\to+\\infty}u_n=0$."
      }
    },
    {
      "id": "hd-2",
      "name": {
        "vi": "HĐ2",
        "en": "Activity 2"
      },
      "page": 105,
      "kind": "activity",
      "problem": {
        "vi": "Nhận biết dãy số có giới hạn hữu hạn. Cho dãy số $(u_n)$ với $u_n=\\dfrac{n+(-1)^n}{n}$. Xét dãy số $(v_n)$ xác định bởi $v_n=u_n-1$. Tính $\\lim_{n\\to+\\infty}v_n$.",
        "en": "Recognising a sequence with a finite limit. Let $u_n=\\dfrac{n+(-1)^n}{n}$. Consider the sequence $(v_n)$ defined by $v_n=u_n-1$. Find $\\lim_{n\\to+\\infty}v_n$."
      },
      "hints": [
        {
          "vi": "Tính $v_n=u_n-1$ và rút gọn.",
          "en": "Compute $v_n=u_n-1$ and simplify."
        },
        {
          "vi": "Bạn có nhận ra dãy này giống dãy ở HĐ1 không?",
          "en": "Do you recognise this sequence from Activity 1?"
        }
      ],
      "solution": {
        "vi": "$v_n=u_n-1=\\dfrac{n+(-1)^n}{n}-1=\\dfrac{(-1)^n}{n}$. Theo HĐ1, $\\lim_{n\\to+\\infty}\\dfrac{(-1)^n}{n}=0$. Vậy $\\lim_{n\\to+\\infty}v_n=0$ (và do đó $u_n\\to1$).",
        "en": "$v_n=u_n-1=\\dfrac{n+(-1)^n}{n}-1=\\dfrac{(-1)^n}{n}$. By Activity 1, $\\lim_{n\\to+\\infty}\\dfrac{(-1)^n}{n}=0$. So $\\lim_{n\\to+\\infty}v_n=0$ (and therefore $u_n\\to1$)."
      }
    },
    {
      "id": "vd-2",
      "name": {
        "vi": "Ví dụ 2",
        "en": "Example 2"
      },
      "page": 106,
      "kind": "example",
      "problem": {
        "vi": "Xét dãy số $(u_n)$ với $u_n=\\dfrac{2n+1}{n}$. Chứng minh rằng $\\lim_{n\\to+\\infty}u_n=2$.",
        "en": "Consider $(u_n)$ with $u_n=\\dfrac{2n+1}{n}$. Prove that $\\lim_{n\\to+\\infty}u_n=2$."
      },
      "hints": [
        {
          "vi": "Dùng điều kiện tương đương: chứng minh $\\lim(u_n-2)=0$.",
          "en": "Use the equivalent condition: prove $\\lim(u_n-2)=0$."
        },
        {
          "vi": "Tính $u_n-2=\\dfrac{2n+1}{n}-2$ rồi quy đồng.",
          "en": "Compute $u_n-2=\\dfrac{2n+1}{n}-2$ and combine the fractions."
        }
      ],
      "solution": {
        "vi": "Ta có $u_n-2=\\dfrac{2n+1}{n}-2=\\dfrac{(2n+1)-2n}{n}=\\dfrac1n\\to0$ khi $n\\to+\\infty$. Do vậy $\\lim_{n\\to+\\infty}u_n=2$.",
        "en": "We have $u_n-2=\\dfrac{2n+1}{n}-2=\\dfrac{(2n+1)-2n}{n}=\\dfrac1n\\to0$ as $n\\to+\\infty$. Hence $\\lim_{n\\to+\\infty}u_n=2$."
      }
    },
    {
      "id": "lt-2",
      "name": {
        "vi": "Luyện tập 2",
        "en": "Practice 2"
      },
      "page": 106,
      "kind": "practice",
      "problem": {
        "vi": "Cho dãy số $(u_n)$ với $u_n=\\dfrac{3\\cdot2^n-1}{2^n}$. Chứng minh rằng $\\lim_{n\\to+\\infty}u_n=3$.",
        "en": "Let $u_n=\\dfrac{3\\cdot2^n-1}{2^n}$. Prove that $\\lim_{n\\to+\\infty}u_n=3$."
      },
      "hints": [
        {
          "vi": "Tính $u_n-3$ rồi rút gọn.",
          "en": "Compute $u_n-3$ and simplify."
        }
      ],
      "solution": {
        "vi": "$u_n-3=\\dfrac{3\\cdot2^n-1}{2^n}-3=\\dfrac{3\\cdot2^n-1-3\\cdot2^n}{2^n}=-\\dfrac1{2^n}=-\\left(\\dfrac12\\right)^n$. Vì $\\left|\\dfrac12\\right|<1$ nên $\\left(\\dfrac12\\right)^n\\to0$, suy ra $u_n-3\\to0$. Vậy $\\lim_{n\\to+\\infty}u_n=3$.",
        "en": "$u_n-3=\\dfrac{3\\cdot2^n-1}{2^n}-3=\\dfrac{3\\cdot2^n-1-3\\cdot2^n}{2^n}=-\\dfrac1{2^n}=-\\left(\\dfrac12\\right)^n$. Since $\\left|\\dfrac12\\right|<1$, $\\left(\\dfrac12\\right)^n\\to0$, so $u_n-3\\to0$. Hence $\\lim_{n\\to+\\infty}u_n=3$."
      }
    },
    {
      "id": "vd-app-1",
      "name": {
        "vi": "Vận dụng 1",
        "en": "Application 1"
      },
      "page": 106,
      "kind": "application",
      "problem": {
        "vi": "Một quả bóng cao su được thả từ độ cao $5$ m xuống một mặt sàn. Sau mỗi lần chạm sàn, quả bóng nảy lên độ cao bằng $\\dfrac23$ độ cao trước đó. Giả sử rằng quả bóng luôn chuyển động vuông góc với mặt sàn và quá trình này tiếp diễn vô hạn lần. Giả sử $u_n$ là độ cao (tính bằng mét) của quả bóng sau lần nảy lên thứ $n$. Chứng minh rằng dãy số $(u_n)$ có giới hạn là $0$.",
        "en": "A rubber ball is dropped from a height of $5$ m onto a floor. After each touch of the floor, the ball bounces up to $\\dfrac23$ of the previous height. Assume the ball always moves perpendicular to the floor and the process continues infinitely often. Let $u_n$ be the height (in metres) of the ball after the $n$-th bounce. Prove that the sequence $(u_n)$ has limit $0$."
      },
      "hints": [
        {
          "vi": "Sau lần nảy thứ nhất độ cao là $5\\cdot\\dfrac23$. Tìm quy luật cho $u_n$.",
          "en": "After the first bounce the height is $5\\cdot\\dfrac23$. Find the pattern for $u_n$."
        },
        {
          "vi": "Viết $u_n=5\\left(\\dfrac23\\right)^n$ và dùng $\\lim q^n=0$ với $|q|<1$.",
          "en": "Write $u_n=5\\left(\\dfrac23\\right)^n$ and use $\\lim q^n=0$ for $|q|<1$."
        }
      ],
      "solution": {
        "vi": "Sau lần nảy thứ nhất, $u_1=5\\cdot\\dfrac23$; sau lần nảy thứ hai, $u_2=u_1\\cdot\\dfrac23=5\\left(\\dfrac23\\right)^2$; …; tổng quát $u_n=5\\left(\\dfrac23\\right)^n$.\nVì $\\left|\\dfrac23\\right|<1$ nên $\\lim_{n\\to+\\infty}\\left(\\dfrac23\\right)^n=0$, do đó $\\lim_{n\\to+\\infty}u_n=5\\cdot0=0$. Nghĩa là độ cao các lần nảy nhỏ dần và tiến về $0$.",
        "en": "After the first bounce $u_1=5\\cdot\\dfrac23$; after the second, $u_2=u_1\\cdot\\dfrac23=5\\left(\\dfrac23\\right)^2$; …; in general $u_n=5\\left(\\dfrac23\\right)^n$.\nSince $\\left|\\dfrac23\\right|<1$, $\\lim_{n\\to+\\infty}\\left(\\dfrac23\\right)^n=0$, so $\\lim_{n\\to+\\infty}u_n=5\\cdot0=0$. That is, the bounce heights shrink and tend to $0$."
      },
      "authorNote": {
        "vi": "SGK không in lời giải cho bài này; lời giải do người biên soạn viết và đã được kiểm tra lại.",
        "en": "The textbook does not print a solution for this item; this solution was written by the compiler and double-checked."
      }
    },
    {
      "id": "hd-3",
      "name": {
        "vi": "HĐ3",
        "en": "Activity 3"
      },
      "page": 106,
      "kind": "activity",
      "problem": {
        "vi": "Hình thành quy tắc tính giới hạn. Cho hai dãy số $(u_n)$ và $(v_n)$ với $u_n=2+\\dfrac1n$, $v_n=3-\\dfrac2n$. Tính và so sánh: $\\lim_{n\\to+\\infty}(u_n+v_n)$ và $\\lim_{n\\to+\\infty}u_n+\\lim_{n\\to+\\infty}v_n$.",
        "en": "Forming the limit laws. Let $u_n=2+\\dfrac1n$ and $v_n=3-\\dfrac2n$. Compute and compare $\\lim_{n\\to+\\infty}(u_n+v_n)$ and $\\lim_{n\\to+\\infty}u_n+\\lim_{n\\to+\\infty}v_n$."
      },
      "hints": [
        {
          "vi": "Tính $u_n+v_n$ rồi lấy giới hạn; sau đó tính riêng từng giới hạn.",
          "en": "Compute $u_n+v_n$ and take its limit; then compute each limit separately."
        }
      ],
      "solution": {
        "vi": "$u_n+v_n=5-\\dfrac1n$ nên $\\lim(u_n+v_n)=5$. Mặt khác $\\lim u_n=2$ và $\\lim v_n=3$ nên $\\lim u_n+\\lim v_n=5$. Hai giá trị bằng nhau: giới hạn của tổng bằng tổng các giới hạn.",
        "en": "$u_n+v_n=5-\\dfrac1n$ so $\\lim(u_n+v_n)=5$. Also $\\lim u_n=2$ and $\\lim v_n=3$ so $\\lim u_n+\\lim v_n=5$. The two values are equal: the limit of a sum is the sum of the limits."
      }
    },
    {
      "id": "vd-3",
      "name": {
        "vi": "Ví dụ 3",
        "en": "Example 3"
      },
      "page": 106,
      "kind": "example",
      "problem": {
        "vi": "Tìm $\\lim_{n\\to+\\infty}\\dfrac{n^2+n+1}{2n^2-1}$.",
        "en": "Find $\\lim_{n\\to+\\infty}\\dfrac{n^2+n+1}{2n^2-1}$."
      },
      "hints": [
        {
          "vi": "Tử và mẫu đều dần tới $+\\infty$, nên chưa dùng được quy tắc thương. Chia cả tử và mẫu cho luỹ thừa cao nhất của $n$.",
          "en": "Numerator and denominator both tend to $+\\infty$, so the quotient rule does not apply yet. Divide both by the highest power of $n$."
        },
        {
          "vi": "Luỹ thừa cao nhất là $n^2$.",
          "en": "The highest power is $n^2$."
        }
      ],
      "solution": {
        "vi": "Chia cả tử và mẫu cho $n^2$ rồi áp dụng các quy tắc tính giới hạn:\n$\\lim\\dfrac{n^2+n+1}{2n^2-1}=\\lim\\dfrac{1+\\frac1n+\\frac1{n^2}}{2-\\frac1{n^2}}=\\dfrac{\\lim\\left(1+\\frac1n+\\frac1{n^2}\\right)}{\\lim\\left(2-\\frac1{n^2}\\right)}=\\dfrac12$.",
        "en": "Divide numerator and denominator by $n^2$ and apply the limit laws:\n$\\lim\\dfrac{n^2+n+1}{2n^2-1}=\\lim\\dfrac{1+\\frac1n+\\frac1{n^2}}{2-\\frac1{n^2}}=\\dfrac{\\lim\\left(1+\\frac1n+\\frac1{n^2}\\right)}{\\lim\\left(2-\\frac1{n^2}\\right)}=\\dfrac12$."
      }
    },
    {
      "id": "lt-3",
      "name": {
        "vi": "Luyện tập 3",
        "en": "Practice 3"
      },
      "page": 107,
      "kind": "practice",
      "problem": {
        "vi": "Tìm $\\lim_{n\\to+\\infty}\\dfrac{\\sqrt{2n^2+1}}{n+1}$.",
        "en": "Find $\\lim_{n\\to+\\infty}\\dfrac{\\sqrt{2n^2+1}}{n+1}$."
      },
      "hints": [
        {
          "vi": "Chia cả tử và mẫu cho $n$ (với $n>0$ thì $n=\\sqrt{n^2}$ nên có thể đưa $n$ vào căn).",
          "en": "Divide numerator and denominator by $n$ (for $n>0$, $n=\\sqrt{n^2}$ so $n$ can go inside the root)."
        },
        {
          "vi": "Được $\\dfrac{\\sqrt{2+\\frac1{n^2}}}{1+\\frac1n}$.",
          "en": "You get $\\dfrac{\\sqrt{2+\\frac1{n^2}}}{1+\\frac1n}$."
        }
      ],
      "solution": {
        "vi": "Với $n>0$: $\\dfrac{\\sqrt{2n^2+1}}{n+1}=\\dfrac{\\sqrt{2+\\frac1{n^2}}}{1+\\frac1n}$. Do $\\lim\\left(2+\\dfrac1{n^2}\\right)=2$ và $\\lim\\left(1+\\dfrac1n\\right)=1$, theo quy tắc căn thức và thương: $\\lim\\dfrac{\\sqrt{2n^2+1}}{n+1}=\\dfrac{\\sqrt2}{1}=\\sqrt2$.",
        "en": "For $n>0$: $\\dfrac{\\sqrt{2n^2+1}}{n+1}=\\dfrac{\\sqrt{2+\\frac1{n^2}}}{1+\\frac1n}$. Since $\\lim\\left(2+\\dfrac1{n^2}\\right)=2$ and $\\lim\\left(1+\\dfrac1n\\right)=1$, by the root and quotient rules: $\\lim\\dfrac{\\sqrt{2n^2+1}}{n+1}=\\dfrac{\\sqrt2}{1}=\\sqrt2$."
      }
    },
    {
      "id": "hd-4",
      "name": {
        "vi": "HĐ4",
        "en": "Activity 4"
      },
      "page": 107,
      "kind": "activity",
      "problem": {
        "vi": "Làm quen với việc tính tổng vô hạn. Cho hình vuông cạnh $1$ (đơn vị độ dài). Chia hình vuông đó thành bốn hình vuông nhỏ bằng nhau, sau đó tô màu hình vuông nhỏ góc dưới bên trái (H.5.2). Lặp lại các thao tác này với hình vuông nhỏ góc trên bên phải. Giả sử quá trình trên tiếp diễn vô hạn lần. Gọi $u_1,u_2,\\dots,u_n,\\dots$ lần lượt là độ dài cạnh của các hình vuông được tô màu.\na) Tính tổng $S_n=u_1+u_2+\\dots+u_n$.\nb) Tìm $S=\\lim_{n\\to+\\infty}S_n$.",
        "en": "Getting used to infinite sums. Take a square of side $1$ (unit of length). Divide it into four equal small squares, then colour the bottom-left small square (Fig. 5.2). Repeat these steps with the top-right small square. Suppose the process continues infinitely often. Let $u_1,u_2,\\dots,u_n,\\dots$ be the side lengths of the coloured squares in turn.\na) Compute $S_n=u_1+u_2+\\dots+u_n$.\nb) Find $S=\\lim_{n\\to+\\infty}S_n$."
      },
      "hints": [
        {
          "vi": "Cạnh hình vuông tô màu đầu tiên là $\\dfrac12$; mỗi lần sau cạnh giảm một nửa. Tìm $u_n$.",
          "en": "The side of the first coloured square is $\\dfrac12$; each time it halves. Find $u_n$."
        },
        {
          "vi": "$(u_n)$ là cấp số nhân với $u_1=\\dfrac12$, $q=\\dfrac12$. Dùng công thức tổng $n$ số hạng đầu.",
          "en": "$(u_n)$ is a geometric progression with $u_1=\\dfrac12$, $q=\\dfrac12$. Use the formula for the sum of the first $n$ terms."
        }
      ],
      "solution": {
        "vi": "a) $u_1=\\dfrac12$, $u_2=\\dfrac14$, …, $u_n=\\dfrac1{2^n}$ là cấp số nhân với $u_1=\\dfrac12$ và $q=\\dfrac12$. Do đó $S_n=\\dfrac{\\frac12\\left(1-\\left(\\frac12\\right)^n\\right)}{1-\\frac12}=1-\\dfrac1{2^n}$.\nb) Vì $\\left(\\dfrac12\\right)^n\\to0$ nên $S=\\lim_{n\\to+\\infty}S_n=1$.",
        "en": "a) $u_1=\\dfrac12$, $u_2=\\dfrac14$, …, $u_n=\\dfrac1{2^n}$ is a geometric progression with $u_1=\\dfrac12$ and $q=\\dfrac12$. Hence $S_n=\\dfrac{\\frac12\\left(1-\\left(\\frac12\\right)^n\\right)}{1-\\frac12}=1-\\dfrac1{2^n}$.\nb) Since $\\left(\\dfrac12\\right)^n\\to0$, $S=\\lim_{n\\to+\\infty}S_n=1$."
      },
      "figure": {
        "id": "fig-5-2",
        "kind": "nested-squares",
        "ratio": 0.5,
        "levels": 6,
        "caption": {
          "vi": "Hình 5.2: các hình vuông được tô màu có cạnh $\\dfrac12,\\dfrac14,\\dfrac18,\\dots$",
          "en": "Figure 5.2: the coloured squares have sides $\\dfrac12,\\dfrac14,\\dfrac18,\\dots$"
        }
      },
      "authorNote": {
        "vi": "SGK không in lời giải cho bài này; lời giải do người biên soạn viết và đã được kiểm tra lại.",
        "en": "The textbook does not print a solution for this item; this solution was written by the compiler and double-checked."
      }
    },
    {
      "id": "vd-4",
      "name": {
        "vi": "Ví dụ 4",
        "en": "Example 4"
      },
      "page": 107,
      "kind": "example",
      "problem": {
        "vi": "Tính tổng $S=1-\\dfrac12+\\dfrac14-\\dfrac18+\\dots+\\left(-\\dfrac12\\right)^{n-1}+\\dots$",
        "en": "Find the sum $S=1-\\dfrac12+\\dfrac14-\\dfrac18+\\dots+\\left(-\\dfrac12\\right)^{n-1}+\\dots$"
      },
      "hints": [
        {
          "vi": "Xác định $u_1$ và công bội $q=\\dfrac{u_2}{u_1}$ (chú ý dấu).",
          "en": "Find $u_1$ and the common ratio $q=\\dfrac{u_2}{u_1}$ (watch the sign)."
        },
        {
          "vi": "Kiểm tra $|q|<1$ rồi dùng $S=\\dfrac{u_1}{1-q}$.",
          "en": "Check $|q|<1$ and use $S=\\dfrac{u_1}{1-q}$."
        }
      ],
      "solution": {
        "vi": "Đây là tổng của cấp số nhân lùi vô hạn với $u_1=1$ và $q=-\\dfrac12$. Do đó\n$S=\\dfrac{u_1}{1-q}=\\dfrac{1}{1-\\left(-\\frac12\\right)}=\\dfrac23$.",
        "en": "This is the sum of an infinite geometric progression with $u_1=1$ and $q=-\\dfrac12$. Therefore\n$S=\\dfrac{u_1}{1-q}=\\dfrac{1}{1-\\left(-\\frac12\\right)}=\\dfrac23$."
      }
    },
    {
      "id": "vd-5",
      "name": {
        "vi": "Ví dụ 5",
        "en": "Example 5"
      },
      "page": 108,
      "kind": "example",
      "problem": {
        "vi": "Biểu diễn số thập phân vô hạn tuần hoàn $2{,}222\\dots$ dưới dạng phân số.",
        "en": "Write the repeating decimal $2.222\\dots$ as a fraction."
      },
      "hints": [
        {
          "vi": "Viết $2{,}222\\dots=2+0{,}2+0{,}02+0{,}002+\\dots$ Các số hạng lập thành cấp số nhân nào?",
          "en": "Write $2.222\\dots=2+0.2+0.02+0.002+\\dots$ Which geometric progression do the terms form?"
        }
      ],
      "solution": {
        "vi": "Ta có $2{,}222\\dots=2+0{,}2+0{,}02+0{,}002+\\dots=2+2\\cdot\\dfrac1{10}+2\\cdot\\dfrac1{10^2}+2\\cdot\\dfrac1{10^3}+\\dots$\nĐây là tổng của cấp số nhân lùi vô hạn với $u_1=2$, $q=\\dfrac1{10}$ nên $2{,}222\\dots=\\dfrac{u_1}{1-q}=\\dfrac{2}{1-\\frac1{10}}=\\dfrac{20}9$.",
        "en": "We have $2.222\\dots=2+0.2+0.02+0.002+\\dots=2+2\\cdot\\dfrac1{10}+2\\cdot\\dfrac1{10^2}+2\\cdot\\dfrac1{10^3}+\\dots$\nThis is the sum of an infinite geometric progression with $u_1=2$, $q=\\dfrac1{10}$, so $2.222\\dots=\\dfrac{u_1}{1-q}=\\dfrac{2}{1-\\frac1{10}}=\\dfrac{20}9$."
      }
    },
    {
      "id": "lt-4",
      "name": {
        "vi": "Luyện tập 4",
        "en": "Practice 4"
      },
      "page": 108,
      "kind": "practice",
      "problem": {
        "vi": "Tính tổng $S=2+\\dfrac27+\\dfrac2{7^2}+\\dots+\\dfrac2{7^{n-1}}+\\dots$",
        "en": "Find the sum $S=2+\\dfrac27+\\dfrac2{7^2}+\\dots+\\dfrac2{7^{n-1}}+\\dots$"
      },
      "hints": [
        {
          "vi": "Xác định $u_1$ và $q$.",
          "en": "Find $u_1$ and $q$."
        }
      ],
      "solution": {
        "vi": "Đây là tổng của cấp số nhân lùi vô hạn với $u_1=2$ và $q=\\dfrac17$ ($|q|<1$). Do đó $S=\\dfrac{2}{1-\\frac17}=\\dfrac{2}{\\frac67}=\\dfrac73$.",
        "en": "This is the sum of an infinite geometric progression with $u_1=2$ and $q=\\dfrac17$ ($|q|<1$). Therefore $S=\\dfrac{2}{1-\\frac17}=\\dfrac{2}{\\frac67}=\\dfrac73$."
      }
    },
    {
      "id": "vd-app-2",
      "name": {
        "vi": "Vận dụng 2 (Giải thích nghịch lí Zeno)",
        "en": "Application 2 (Explaining Zeno's paradox)"
      },
      "page": 108,
      "kind": "application",
      "problem": {
        "vi": "Để đơn giản, ta giả sử Achilles chạy với vận tốc $100$ km/h, vận tốc của rùa là $1$ km/h và khoảng cách ban đầu $a=100$ km.\na) Tính thời gian $t_1,t_2,\\dots,t_n,\\dots$ tương ứng để Achilles đi từ $A_1$ đến $A_2$, từ $A_2$ đến $A_3$, …, từ $A_n$ đến $A_{n+1}$, …\nb) Tính tổng thời gian cần thiết để Achilles chạy hết các quãng đường $A_1A_2,A_2A_3,\\dots,A_nA_{n+1},\\dots$ tức là thời gian cần thiết để Achilles đuổi kịp rùa.\nc) Sai lầm trong lập luận của Zeno là ở đâu?",
        "en": "For simplicity assume Achilles runs at $100$ km/h, the tortoise at $1$ km/h and the initial distance is $a=100$ km.\na) Find the times $t_1,t_2,\\dots,t_n,\\dots$ for Achilles to go from $A_1$ to $A_2$, from $A_2$ to $A_3$, …, from $A_n$ to $A_{n+1}$, …\nb) Find the total time needed for Achilles to run all the distances $A_1A_2,A_2A_3,\\dots,A_nA_{n+1},\\dots$, i.e. the time needed for Achilles to catch the tortoise.\nc) Where is the mistake in Zeno's argument?"
      },
      "hints": [
        {
          "vi": "$A_1A_2=100$ km nên $t_1=\\dfrac{100}{100}$ h. Trong thời gian $t_1$ rùa đi được bao nhiêu km? Đó chính là $A_2A_3$.",
          "en": "$A_1A_2=100$ km so $t_1=\\dfrac{100}{100}$ h. How far does the tortoise go during $t_1$? That is $A_2A_3$."
        },
        {
          "vi": "Mỗi lần quãng đường giảm $100$ lần. Các $t_n$ lập thành cấp số nhân với $q=\\dfrac1{100}$.",
          "en": "Each time the distance shrinks $100$ times. The $t_n$ form a geometric progression with $q=\\dfrac1{100}$."
        },
        {
          "vi": "Câu c: tổng vô hạn các số dương có nhất thiết là vô hạn không?",
          "en": "Part c: must an infinite sum of positive numbers always be infinite?"
        }
      ],
      "solution": {
        "vi": "a) $A_1A_2=100$ km nên $t_1=\\dfrac{100}{100}=1$ h. Trong $1$ h rùa đi được $1$ km nên $A_2A_3=1$ km, $t_2=\\dfrac1{100}$ h. Tương tự $A_3A_4=\\dfrac1{100}$ km, $t_3=\\dfrac1{100^2}$ h, … Tổng quát $t_n=\\dfrac1{100^{n-1}}$ (giờ).\nb) $(t_n)$ là cấp số nhân lùi vô hạn với $t_1=1$, $q=\\dfrac1{100}$. Tổng thời gian là $T=\\dfrac{1}{1-\\frac1{100}}=\\dfrac{100}{99}\\approx1{,}0101$ giờ (khoảng $1$ giờ $36$ giây). Đó là thời gian Achilles đuổi kịp rùa.\nc) Zeno cho rằng tổng của vô hạn các khoảng thời gian dương thì phải là vô hạn. Điều đó sai: tổng của một cấp số nhân lùi vô hạn là một số hữu hạn ($\\dfrac{100}{99}$ giờ), nên Achilles đuổi kịp rùa sau một khoảng thời gian hữu hạn.",
        "en": "a) $A_1A_2=100$ km so $t_1=\\dfrac{100}{100}=1$ h. In $1$ h the tortoise goes $1$ km so $A_2A_3=1$ km and $t_2=\\dfrac1{100}$ h. Similarly $A_3A_4=\\dfrac1{100}$ km, $t_3=\\dfrac1{100^2}$ h, … In general $t_n=\\dfrac1{100^{n-1}}$ (hours).\nb) $(t_n)$ is an infinite geometric progression with $t_1=1$, $q=\\dfrac1{100}$. The total time is $T=\\dfrac{1}{1-\\frac1{100}}=\\dfrac{100}{99}\\approx1.0101$ hours (about $1$ hour $36$ seconds). That is the time for Achilles to catch the tortoise.\nc) Zeno assumed that the sum of infinitely many positive time intervals must be infinite. That is false: the sum of an infinite geometric progression is a finite number ($\\dfrac{100}{99}$ hours), so Achilles catches the tortoise after a finite time."
      },
      "figure": {
        "id": "fig-5-1",
        "kind": "zeno",
        "achillesSpeed": 100,
        "tortoiseSpeed": 1,
        "gap": 100,
        "caption": {
          "vi": "Hình 5.1 (mô phỏng): Achilles đuổi rùa — các khoảng thời gian $t_n$ giảm rất nhanh",
          "en": "Figure 5.1 (simulation): Achilles chases the tortoise — the time intervals $t_n$ shrink very fast"
        }
      },
      "authorNote": {
        "vi": "SGK không in lời giải cho bài này; lời giải do người biên soạn viết và đã được kiểm tra lại.",
        "en": "The textbook does not print a solution for this item; this solution was written by the compiler and double-checked."
      }
    },
    {
      "id": "hd-5",
      "name": {
        "vi": "HĐ5",
        "en": "Activity 5"
      },
      "page": 108,
      "kind": "activity",
      "problem": {
        "vi": "Nhận biết giới hạn vô cực. Một loại vi khuẩn được nuôi cấy với số lượng ban đầu là $50$. Sau mỗi chu kì $4$ giờ, số lượng của chúng sẽ tăng gấp đôi.\na) Dự đoán công thức tính số vi khuẩn $u_n$ sau chu kì thứ $n$.\nb) Sau bao lâu, số lượng vi khuẩn sẽ vượt con số $10\\,000$?",
        "en": "Recognising infinite limits. A kind of bacteria is cultured with an initial number of $50$. After every cycle of $4$ hours their number doubles.\na) Predict a formula for the number $u_n$ of bacteria after the $n$-th cycle.\nb) After how long will the number of bacteria exceed $10{,}000$?"
      },
      "hints": [
        {
          "vi": "Sau chu kì $1$: $50\\cdot2$; sau chu kì $2$: $50\\cdot2^2$; … Tìm quy luật.",
          "en": "After cycle $1$: $50\\cdot2$; after cycle $2$: $50\\cdot2^2$; … Find the pattern."
        },
        {
          "vi": "Giải $50\\cdot2^n>10\\,000\\iff2^n>200$. Thử $n=7$ và $n=8$.",
          "en": "Solve $50\\cdot2^n>10{,}000\\iff2^n>200$. Try $n=7$ and $n=8$."
        }
      ],
      "solution": {
        "vi": "a) $u_n=50\\cdot2^n$.\nb) $50\\cdot2^n>10\\,000\\iff2^n>200$. Vì $2^7=128<200<256=2^8$ nên cần $n\\ge8$. Sau $8$ chu kì, tức $8\\cdot4=32$ giờ, số vi khuẩn là $50\\cdot256=12\\,800>10\\,000$ (còn sau $7$ chu kì chỉ có $6\\,400$).\nNhận xét: $u_n=50\\cdot2^n\\to+\\infty$ khi $n\\to+\\infty$.",
        "en": "a) $u_n=50\\cdot2^n$.\nb) $50\\cdot2^n>10{,}000\\iff2^n>200$. Since $2^7=128<200<256=2^8$ we need $n\\ge8$. After $8$ cycles, i.e. $8\\cdot4=32$ hours, there are $50\\cdot256=12{,}800>10{,}000$ bacteria (after $7$ cycles there are only $6{,}400$).\nRemark: $u_n=50\\cdot2^n\\to+\\infty$ as $n\\to+\\infty$."
      },
      "authorNote": {
        "vi": "SGK không in lời giải cho bài này; lời giải do người biên soạn viết và đã được kiểm tra lại.",
        "en": "The textbook does not print a solution for this item; this solution was written by the compiler and double-checked."
      }
    },
    {
      "id": "vd-6",
      "name": {
        "vi": "Ví dụ 6",
        "en": "Example 6"
      },
      "page": 109,
      "kind": "example",
      "problem": {
        "vi": "Tính $\\lim_{n\\to+\\infty}(n^2-2n)$.",
        "en": "Find $\\lim_{n\\to+\\infty}(n^2-2n)$."
      },
      "hints": [
        {
          "vi": "Dạng $+\\infty-\\infty$: đặt $n^2$ làm thừa số chung.",
          "en": "The form $+\\infty-\\infty$: factor out $n^2$."
        },
        {
          "vi": "Dùng quy tắc: $\\lim u_n=+\\infty$ và $\\lim v_n=a>0$ thì $\\lim u_nv_n=+\\infty$.",
          "en": "Use the rule: $\\lim u_n=+\\infty$ and $\\lim v_n=a>0$ give $\\lim u_nv_n=+\\infty$."
        }
      ],
      "solution": {
        "vi": "Ta có $n^2-2n=n^2\\left(1-\\dfrac2n\\right)$. Hơn nữa $\\lim_{n\\to+\\infty}n^2=+\\infty$ và $\\lim_{n\\to+\\infty}\\left(1-\\dfrac2n\\right)=1>0$. Do đó $\\lim_{n\\to+\\infty}(n^2-2n)=+\\infty$.",
        "en": "We have $n^2-2n=n^2\\left(1-\\dfrac2n\\right)$. Moreover $\\lim_{n\\to+\\infty}n^2=+\\infty$ and $\\lim_{n\\to+\\infty}\\left(1-\\dfrac2n\\right)=1>0$. Hence $\\lim_{n\\to+\\infty}(n^2-2n)=+\\infty$."
      }
    },
    {
      "id": "lt-5",
      "name": {
        "vi": "Luyện tập 5",
        "en": "Practice 5"
      },
      "page": 109,
      "kind": "practice",
      "problem": {
        "vi": "Tính $\\lim_{n\\to+\\infty}\\left(n-\\sqrt n\\right)$.",
        "en": "Find $\\lim_{n\\to+\\infty}\\left(n-\\sqrt n\\right)$."
      },
      "hints": [
        {
          "vi": "Đặt $n$ làm thừa số chung: $n-\\sqrt n=n\\left(1-\\dfrac1{\\sqrt n}\\right)$.",
          "en": "Factor out $n$: $n-\\sqrt n=n\\left(1-\\dfrac1{\\sqrt n}\\right)$."
        }
      ],
      "solution": {
        "vi": "Ta có $n-\\sqrt n=n\\left(1-\\dfrac1{\\sqrt n}\\right)$. Vì $\\lim n=+\\infty$ và $\\lim\\left(1-\\dfrac1{\\sqrt n}\\right)=1>0$ nên $\\lim_{n\\to+\\infty}\\left(n-\\sqrt n\\right)=+\\infty$.",
        "en": "We have $n-\\sqrt n=n\\left(1-\\dfrac1{\\sqrt n}\\right)$. Since $\\lim n=+\\infty$ and $\\lim\\left(1-\\dfrac1{\\sqrt n}\\right)=1>0$, $\\lim_{n\\to+\\infty}\\left(n-\\sqrt n\\right)=+\\infty$."
      }
    },
    {
      "id": "bt-5-1",
      "name": {
        "vi": "Bài 5.1",
        "en": "Exercise 5.1"
      },
      "page": 109,
      "kind": "exercise",
      "problem": {
        "vi": "Tìm các giới hạn sau:\na) $\\lim_{n\\to+\\infty}\\dfrac{n^2+n+1}{2n^2+1}$;\nb) $\\lim_{n\\to+\\infty}\\left(\\sqrt{n^2+2n}-n\\right)$.",
        "en": "Find the following limits:\na) $\\lim_{n\\to+\\infty}\\dfrac{n^2+n+1}{2n^2+1}$;\nb) $\\lim_{n\\to+\\infty}\\left(\\sqrt{n^2+2n}-n\\right)$."
      },
      "hints": [
        {
          "vi": "a) Chia cả tử và mẫu cho $n^2$. b) Nhân và chia với biểu thức liên hợp $\\sqrt{n^2+2n}+n$.",
          "en": "a) Divide numerator and denominator by $n^2$. b) Multiply and divide by the conjugate $\\sqrt{n^2+2n}+n$."
        }
      ],
      "solution": {
        "vi": "a) $\\dfrac{n^2+n+1}{2n^2+1}=\\dfrac{1+\\frac1n+\\frac1{n^2}}{2+\\frac1{n^2}}\\to\\dfrac12$.\nb) $\\sqrt{n^2+2n}-n=\\dfrac{(n^2+2n)-n^2}{\\sqrt{n^2+2n}+n}=\\dfrac{2n}{\\sqrt{n^2+2n}+n}=\\dfrac{2}{\\sqrt{1+\\frac2n}+1}\\to\\dfrac{2}{1+1}=1$.",
        "en": "a) $\\dfrac{n^2+n+1}{2n^2+1}=\\dfrac{1+\\frac1n+\\frac1{n^2}}{2+\\frac1{n^2}}\\to\\dfrac12$.\nb) $\\sqrt{n^2+2n}-n=\\dfrac{(n^2+2n)-n^2}{\\sqrt{n^2+2n}+n}=\\dfrac{2n}{\\sqrt{n^2+2n}+n}=\\dfrac{2}{\\sqrt{1+\\frac2n}+1}\\to\\dfrac{2}{1+1}=1$."
      },
      "authorNote": {
        "vi": "SGK không in lời giải cho bài này; lời giải do người biên soạn viết và đã được kiểm tra lại.",
        "en": "The textbook does not print a solution for this item; this solution was written by the compiler and double-checked."
      }
    },
    {
      "id": "bt-5-2",
      "name": {
        "vi": "Bài 5.2",
        "en": "Exercise 5.2"
      },
      "page": 109,
      "kind": "exercise",
      "problem": {
        "vi": "Cho hai dãy số không âm $(u_n)$ và $(v_n)$ với $\\lim_{n\\to+\\infty}u_n=2$ và $\\lim_{n\\to+\\infty}v_n=3$. Tìm các giới hạn sau:\na) $\\lim_{n\\to+\\infty}\\dfrac{u_n^2}{v_n-u_n}$;\nb) $\\lim_{n\\to+\\infty}\\sqrt{u_n+2v_n}$.",
        "en": "Let $(u_n)$ and $(v_n)$ be two non-negative sequences with $\\lim_{n\\to+\\infty}u_n=2$ and $\\lim_{n\\to+\\infty}v_n=3$. Find the following limits:\na) $\\lim_{n\\to+\\infty}\\dfrac{u_n^2}{v_n-u_n}$;\nb) $\\lim_{n\\to+\\infty}\\sqrt{u_n+2v_n}$."
      },
      "hints": [
        {
          "vi": "Áp dụng quy tắc tích, hiệu, thương. Ở câu a, kiểm tra giới hạn của mẫu có khác $0$ không.",
          "en": "Apply the product, difference and quotient rules. In part a check that the limit of the denominator is non-zero."
        },
        {
          "vi": "Câu b: $u_n+2v_n\\ge0$ nên dùng quy tắc căn thức.",
          "en": "Part b: $u_n+2v_n\\ge0$ so use the square-root rule."
        }
      ],
      "solution": {
        "vi": "a) $\\lim u_n^2=2^2=4$ và $\\lim(v_n-u_n)=3-2=1\\ne0$. Do đó $\\lim\\dfrac{u_n^2}{v_n-u_n}=\\dfrac41=4$.\nb) $u_n+2v_n\\ge0$ và $\\lim(u_n+2v_n)=2+2\\cdot3=8$. Do đó $\\lim\\sqrt{u_n+2v_n}=\\sqrt8=2\\sqrt2$.",
        "en": "a) $\\lim u_n^2=2^2=4$ and $\\lim(v_n-u_n)=3-2=1\\ne0$. Hence $\\lim\\dfrac{u_n^2}{v_n-u_n}=\\dfrac41=4$.\nb) $u_n+2v_n\\ge0$ and $\\lim(u_n+2v_n)=2+2\\cdot3=8$. Hence $\\lim\\sqrt{u_n+2v_n}=\\sqrt8=2\\sqrt2$."
      },
      "authorNote": {
        "vi": "SGK không in lời giải cho bài này; lời giải do người biên soạn viết và đã được kiểm tra lại.",
        "en": "The textbook does not print a solution for this item; this solution was written by the compiler and double-checked."
      }
    },
    {
      "id": "bt-5-3",
      "name": {
        "vi": "Bài 5.3",
        "en": "Exercise 5.3"
      },
      "page": 109,
      "kind": "exercise",
      "problem": {
        "vi": "Tìm giới hạn của các dãy số cho bởi:\na) $u_n=\\dfrac{n^2+1}{2n-1}$;\nb) $v_n=\\sqrt{2n^2+1}-n$.",
        "en": "Find the limits of the sequences given by:\na) $u_n=\\dfrac{n^2+1}{2n-1}$;\nb) $v_n=\\sqrt{2n^2+1}-n$."
      },
      "hints": [
        {
          "vi": "Cả hai dần tới $+\\infty$. Đặt $n$ làm thừa số chung rồi dùng quy tắc tích với $+\\infty$.",
          "en": "Both tend to $+\\infty$. Factor out $n$ and use the product rule with $+\\infty$."
        },
        {
          "vi": "b) $\\sqrt{2n^2+1}=n\\sqrt{2+\\frac1{n^2}}$.",
          "en": "b) $\\sqrt{2n^2+1}=n\\sqrt{2+\\frac1{n^2}}$."
        }
      ],
      "solution": {
        "vi": "a) $u_n=\\dfrac{n^2+1}{2n-1}=n\\cdot\\dfrac{1+\\frac1{n^2}}{2-\\frac1n}$. Vì $\\lim n=+\\infty$ và $\\lim\\dfrac{1+\\frac1{n^2}}{2-\\frac1n}=\\dfrac12>0$ nên $\\lim u_n=+\\infty$.\nb) $v_n=n\\left(\\sqrt{2+\\dfrac1{n^2}}-1\\right)$. Vì $\\lim n=+\\infty$ và $\\lim\\left(\\sqrt{2+\\frac1{n^2}}-1\\right)=\\sqrt2-1>0$ nên $\\lim v_n=+\\infty$.",
        "en": "a) $u_n=\\dfrac{n^2+1}{2n-1}=n\\cdot\\dfrac{1+\\frac1{n^2}}{2-\\frac1n}$. Since $\\lim n=+\\infty$ and $\\lim\\dfrac{1+\\frac1{n^2}}{2-\\frac1n}=\\dfrac12>0$, $\\lim u_n=+\\infty$.\nb) $v_n=n\\left(\\sqrt{2+\\dfrac1{n^2}}-1\\right)$. Since $\\lim n=+\\infty$ and $\\lim\\left(\\sqrt{2+\\frac1{n^2}}-1\\right)=\\sqrt2-1>0$, $\\lim v_n=+\\infty$."
      },
      "authorNote": {
        "vi": "SGK không in lời giải cho bài này; lời giải do người biên soạn viết và đã được kiểm tra lại.",
        "en": "The textbook does not print a solution for this item; this solution was written by the compiler and double-checked."
      }
    },
    {
      "id": "bt-5-4",
      "name": {
        "vi": "Bài 5.4",
        "en": "Exercise 5.4"
      },
      "page": 109,
      "kind": "exercise",
      "problem": {
        "vi": "Viết các số thập phân vô hạn tuần hoàn sau đây dưới dạng phân số:\na) $1,(12)=1{,}121212\\dots$;\nb) $3,(102)=3{,}102102102\\dots$",
        "en": "Write the following repeating decimals as fractions:\na) $1,(12)=1.121212\\dots$;\nb) $3,(102)=3.102102102\\dots$"
      },
      "hints": [
        {
          "vi": "Tách phần nguyên và phần tuần hoàn thành tổng của cấp số nhân lùi vô hạn.",
          "en": "Split off the integer part and write the repeating part as the sum of an infinite geometric progression."
        },
        {
          "vi": "a) $0{,}12+0{,}0012+\\dots$ có $u_1=0{,}12$, $q=0{,}01$. b) $0{,}102+0{,}000102+\\dots$ có $u_1=0{,}102$, $q=0{,}001$.",
          "en": "a) $0.12+0.0012+\\dots$ has $u_1=0.12$, $q=0.01$. b) $0.102+0.000102+\\dots$ has $u_1=0.102$, $q=0.001$."
        }
      ],
      "solution": {
        "vi": "a) $1{,}121212\\dots=1+0{,}12+0{,}0012+\\dots=1+\\dfrac{0{,}12}{1-0{,}01}=1+\\dfrac{12}{99}=1+\\dfrac4{33}=\\dfrac{37}{33}$.\nb) $3{,}102102\\dots=3+0{,}102+0{,}000102+\\dots=3+\\dfrac{0{,}102}{1-0{,}001}=3+\\dfrac{102}{999}=3+\\dfrac{34}{333}=\\dfrac{1033}{333}$.",
        "en": "a) $1.121212\\dots=1+0.12+0.0012+\\dots=1+\\dfrac{0.12}{1-0.01}=1+\\dfrac{12}{99}=1+\\dfrac4{33}=\\dfrac{37}{33}$.\nb) $3.102102\\dots=3+0.102+0.000102+\\dots=3+\\dfrac{0.102}{1-0.001}=3+\\dfrac{102}{999}=3+\\dfrac{34}{333}=\\dfrac{1033}{333}$."
      },
      "authorNote": {
        "vi": "SGK không in lời giải cho bài này; lời giải do người biên soạn viết và đã được kiểm tra lại.",
        "en": "The textbook does not print a solution for this item; this solution was written by the compiler and double-checked."
      }
    },
    {
      "id": "bt-5-5",
      "name": {
        "vi": "Bài 5.5",
        "en": "Exercise 5.5"
      },
      "page": 109,
      "kind": "exercise",
      "problem": {
        "vi": "Một bệnh nhân hằng ngày phải uống một viên thuốc $150$ mg. Sau ngày đầu, trước mỗi lần uống, hàm lượng thuốc cũ trong cơ thể vẫn còn $5\\%$. Tính lượng thuốc có trong cơ thể sau khi uống viên thuốc của ngày thứ $5$. Ước tính lượng thuốc trong cơ thể nếu bệnh nhân sử dụng thuốc trong một thời gian dài.",
        "en": "A patient must take a $150$ mg pill every day. After the first day, just before each pill, $5\\%$ of the previous drug is still in the body. Find the amount of drug in the body right after taking the pill on day $5$. Estimate the amount of drug in the body if the patient takes the medicine for a long time."
      },
      "hints": [
        {
          "vi": "Gọi $a_n$ là lượng thuốc (mg) ngay sau khi uống viên ngày thứ $n$. Khi đó $a_1=150$ và $a_n=150+0{,}05\\,a_{n-1}$.",
          "en": "Let $a_n$ be the amount of drug (mg) right after the pill on day $n$. Then $a_1=150$ and $a_n=150+0.05\\,a_{n-1}$."
        },
        {
          "vi": "Khai triển: $a_n=150\\left(1+0{,}05+0{,}05^2+\\dots+0{,}05^{n-1}\\right)$ — tổng của cấp số nhân với $q=0{,}05$.",
          "en": "Expand: $a_n=150\\left(1+0.05+0.05^2+\\dots+0.05^{n-1}\\right)$ — a geometric sum with $q=0.05$."
        },
        {
          "vi": "Dùng lâu dài là cho $n\\to+\\infty$: tổng cấp số nhân lùi vô hạn.",
          "en": "Long-term use means $n\\to+\\infty$: an infinite geometric sum."
        }
      ],
      "solution": {
        "vi": "Gọi $a_n$ (mg) là lượng thuốc trong cơ thể ngay sau khi uống viên ở ngày thứ $n$. Ta có $a_1=150$, $a_2=150+0{,}05\\cdot150$, … nên\n$a_n=150\\left(1+0{,}05+0{,}05^2+\\dots+0{,}05^{n-1}\\right)=150\\cdot\\dfrac{1-0{,}05^n}{1-0{,}05}$.\nSau ngày thứ $5$: $a_5=150\\cdot\\dfrac{1-0{,}05^5}{0{,}95}\\approx157{,}895$ mg.\nDùng lâu dài: $\\lim_{n\\to+\\infty}a_n=\\dfrac{150}{1-0{,}05}=\\dfrac{150}{0{,}95}=\\dfrac{3000}{19}\\approx157{,}89$ mg. Lượng thuốc trong cơ thể sẽ ổn định quanh $157{,}89$ mg.",
        "en": "Let $a_n$ (mg) be the amount of drug in the body right after the pill on day $n$. We have $a_1=150$, $a_2=150+0.05\\cdot150$, … so\n$a_n=150\\left(1+0.05+0.05^2+\\dots+0.05^{n-1}\\right)=150\\cdot\\dfrac{1-0.05^n}{1-0.05}$.\nAfter day $5$: $a_5=150\\cdot\\dfrac{1-0.05^5}{0.95}\\approx157.895$ mg.\nFor long-term use: $\\lim_{n\\to+\\infty}a_n=\\dfrac{150}{1-0.05}=\\dfrac{150}{0.95}=\\dfrac{3000}{19}\\approx157.89$ mg. The amount of drug stabilises around $157.89$ mg."
      },
      "authorNote": {
        "vi": "SGK không in lời giải cho bài này; lời giải do người biên soạn viết và đã được kiểm tra lại.",
        "en": "The textbook does not print a solution for this item; this solution was written by the compiler and double-checked."
      }
    },
    {
      "id": "bt-5-6",
      "name": {
        "vi": "Bài 5.6",
        "en": "Exercise 5.6"
      },
      "page": 109,
      "kind": "exercise",
      "problem": {
        "vi": "Cho tam giác $ABC$ vuông tại $A$, có $AB=h$ và góc $B$ bằng $\\alpha$ (H.5.3). Từ $A$ kẻ $AA_1\\perp BC$, từ $A_1$ kẻ $A_1A_2\\perp AC$, sau đó lại kẻ $A_2A_3\\perp BC$. Tiếp tục quá trình trên, ta được đường gấp khúc vô hạn $AA_1A_2A_3\\dots$ Tính độ dài đường gấp khúc này theo $h$ và $\\alpha$.",
        "en": "Let $ABC$ be a triangle with a right angle at $A$, $AB=h$ and angle $B$ equal to $\\alpha$ (Fig. 5.3). From $A$ draw $AA_1\\perp BC$, from $A_1$ draw $A_1A_2\\perp AC$, then draw $A_2A_3\\perp BC$. Continuing this process gives an infinite broken line $AA_1A_2A_3\\dots$ Find the length of this broken line in terms of $h$ and $\\alpha$."
      },
      "hints": [
        {
          "vi": "Tính $AA_1$ trong tam giác vuông $ABA_1$ (góc $B=\\alpha$): $AA_1=h\\sin\\alpha$.",
          "en": "Compute $AA_1$ in the right triangle $ABA_1$ (angle $B=\\alpha$): $AA_1=h\\sin\\alpha$."
        },
        {
          "vi": "Các đoạn kế tiếp lập thành cấp số nhân: mỗi đoạn bằng đoạn trước nhân $\\sin\\alpha$ (các tam giác vuông liên tiếp đều có một góc nhọn bằng $\\alpha$).",
          "en": "The successive segments form a geometric progression: each is the previous one times $\\sin\\alpha$ (the successive right triangles each have an acute angle equal to $\\alpha$)."
        },
        {
          "vi": "Vì $0<\\alpha<90^\\circ$ nên $0<\\sin\\alpha<1$: dùng công thức tổng của cấp số nhân lùi vô hạn.",
          "en": "Since $0<\\alpha<90^\\circ$, $0<\\sin\\alpha<1$: use the sum of an infinite geometric progression."
        }
      ],
      "solution": {
        "vi": "Trong tam giác vuông $ABA_1$ (vuông tại $A_1$, góc $B=\\alpha$): $AA_1=AB\\sin\\alpha=h\\sin\\alpha$.\nVì $AA_1\\perp BC$ và $AB\\perp AC$ nên $\\widehat{A_1AC}=\\widehat B=\\alpha$. Trong tam giác vuông $AA_1A_2$ (vuông tại $A_2$): $A_1A_2=AA_1\\sin\\alpha=h\\sin^2\\alpha$. Lập luận tương tự (mỗi tam giác vuông kế tiếp có một góc nhọn bằng $\\alpha$): $A_2A_3=A_1A_2\\sin\\alpha=h\\sin^3\\alpha$, …\nCác độ dài $AA_1,A_1A_2,A_2A_3,\\dots$ lập thành cấp số nhân với $u_1=h\\sin\\alpha$ và $q=\\sin\\alpha$, $0<q<1$. Vậy độ dài đường gấp khúc là\n$$S=\\dfrac{h\\sin\\alpha}{1-\\sin\\alpha}.$$",
        "en": "In the right triangle $ABA_1$ (right angle at $A_1$, angle $B=\\alpha$): $AA_1=AB\\sin\\alpha=h\\sin\\alpha$.\nSince $AA_1\\perp BC$ and $AB\\perp AC$, $\\widehat{A_1AC}=\\widehat B=\\alpha$. In the right triangle $AA_1A_2$ (right angle at $A_2$): $A_1A_2=AA_1\\sin\\alpha=h\\sin^2\\alpha$. By similar reasoning (each successive right triangle has an acute angle equal to $\\alpha$): $A_2A_3=A_1A_2\\sin\\alpha=h\\sin^3\\alpha$, …\nThe lengths $AA_1,A_1A_2,A_2A_3,\\dots$ form a geometric progression with $u_1=h\\sin\\alpha$ and $q=\\sin\\alpha$, $0<q<1$. So the length of the broken line is\n$$S=\\dfrac{h\\sin\\alpha}{1-\\sin\\alpha}.$$"
      },
      "figure": {
        "id": "fig-5-3",
        "kind": "zigzag-triangle",
        "h": 1,
        "alphaMinDeg": 10,
        "alphaMaxDeg": 80,
        "alphaDefaultDeg": 30,
        "terms": 12,
        "caption": {
          "vi": "Hình 5.3: kéo thanh trượt $\\alpha$ để thấy đường gấp khúc và tổng $\\dfrac{h\\sin\\alpha}{1-\\sin\\alpha}$",
          "en": "Figure 5.3: drag the slider $\\alpha$ to see the broken line and the sum $\\dfrac{h\\sin\\alpha}{1-\\sin\\alpha}$"
        }
      },
      "authorNote": {
        "vi": "SGK không in lời giải cho bài này; lời giải do người biên soạn viết và đã được kiểm tra lại.",
        "en": "The textbook does not print a solution for this item; this solution was written by the compiler and double-checked."
      }
    }
  ],
  "quiz": {
    "levels": {
      "recognition": {
        "vi": "Nhận biết",
        "en": "Recognition"
      },
      "comprehension": {
        "vi": "Thông hiểu",
        "en": "Comprehension"
      },
      "application": {
        "vi": "Vận dụng",
        "en": "Application"
      }
    },
    "scoring": {
      "multipleChoice": {
        "perQuestion": 1,
        "note": {
          "vi": "Mỗi câu đúng được 1 điểm.",
          "en": "1 point per correct question."
        }
      },
      "trueFalse": {
        "byCorrectCount": {
          "0": 0,
          "1": 0.1,
          "2": 0.25,
          "3": 0.5,
          "4": 1
        },
        "note": {
          "vi": "Đúng 1 ý: 0,1 điểm; 2 ý: 0,25 điểm; 3 ý: 0,5 điểm; cả 4 ý: 1 điểm.",
          "en": "1 correct statement: 0.1; 2 correct: 0.25; 3 correct: 0.5; all 4 correct: 1 point."
        }
      },
      "shortAnswer": {
        "perQuestion": 1,
        "note": {
          "vi": "Mỗi câu đúng được 1 điểm.",
          "en": "1 point per correct question."
        }
      }
    },
    "multipleChoice": [
      {
        "id": "mcq-1",
        "level": "recognition",
        "skill": "sec-1a",
        "question": {
          "vi": "$\\lim_{n\\to+\\infty}\\left(\\dfrac23\\right)^n$ bằng:",
          "en": "$\\lim_{n\\to+\\infty}\\left(\\dfrac23\\right)^n$ equals:"
        },
        "options": [
          {
            "vi": "$\\dfrac23$",
            "en": "$\\dfrac23$"
          },
          {
            "vi": "$1$",
            "en": "$1$"
          },
          {
            "vi": "$+\\infty$",
            "en": "$+\\infty$"
          },
          {
            "vi": "$0$",
            "en": "$0$"
          }
        ],
        "correctIndex": 3,
        "explanation": {
          "vi": "Vì $q=\\dfrac23$ thoả $|q|<1$ nên $\\lim q^n=0$.",
          "en": "Since $q=\\dfrac23$ satisfies $|q|<1$, $\\lim q^n=0$."
        }
      },
      {
        "id": "mcq-2",
        "level": "recognition",
        "skill": "sec-4",
        "question": {
          "vi": "$\\lim_{n\\to+\\infty}2^n$ bằng:",
          "en": "$\\lim_{n\\to+\\infty}2^n$ equals:"
        },
        "options": [
          {
            "vi": "$+\\infty$",
            "en": "$+\\infty$"
          },
          {
            "vi": "$0$",
            "en": "$0$"
          },
          {
            "vi": "$2$",
            "en": "$2$"
          },
          {
            "vi": "$1$",
            "en": "$1$"
          }
        ],
        "correctIndex": 0,
        "explanation": {
          "vi": "Với $q=2>1$ ta có $\\lim q^n=+\\infty$.",
          "en": "For $q=2>1$ we have $\\lim q^n=+\\infty$."
        }
      },
      {
        "id": "mcq-3",
        "level": "recognition",
        "skill": "sec-1b",
        "question": {
          "vi": "Dãy số $(u_n)$ có giới hạn bằng số thực $a$ khi $n\\to+\\infty$ khi và chỉ khi:",
          "en": "A sequence $(u_n)$ has limit the real number $a$ as $n\\to+\\infty$ if and only if:"
        },
        "options": [
          {
            "vi": "$\\lim(u_n+a)=0$",
            "en": "$\\lim(u_n+a)=0$"
          },
          {
            "vi": "$\\lim(u_n-a)=0$",
            "en": "$\\lim(u_n-a)=0$"
          },
          {
            "vi": "$u_n=a$ với mọi $n$",
            "en": "$u_n=a$ for all $n$"
          },
          {
            "vi": "$\\lim|u_n|=a$",
            "en": "$\\lim|u_n|=a$"
          }
        ],
        "correctIndex": 1,
        "explanation": {
          "vi": "Theo định nghĩa, $\\lim u_n=a\\iff\\lim(u_n-a)=0$.",
          "en": "By definition, $\\lim u_n=a\\iff\\lim(u_n-a)=0$."
        }
      },
      {
        "id": "mcq-4",
        "level": "comprehension",
        "skill": "sec-2",
        "question": {
          "vi": "$\\lim_{n\\to+\\infty}\\dfrac{3n^2-n+2}{n^2+4}$ bằng:",
          "en": "$\\lim_{n\\to+\\infty}\\dfrac{3n^2-n+2}{n^2+4}$ equals:"
        },
        "options": [
          {
            "vi": "$1$",
            "en": "$1$"
          },
          {
            "vi": "$0$",
            "en": "$0$"
          },
          {
            "vi": "$3$",
            "en": "$3$"
          },
          {
            "vi": "$+\\infty$",
            "en": "$+\\infty$"
          }
        ],
        "correctIndex": 2,
        "explanation": {
          "vi": "Chia cả tử và mẫu cho $n^2$: $\\dfrac{3-\\frac1n+\\frac2{n^2}}{1+\\frac4{n^2}}\\to\\dfrac31=3$.",
          "en": "Divide numerator and denominator by $n^2$: $\\dfrac{3-\\frac1n+\\frac2{n^2}}{1+\\frac4{n^2}}\\to\\dfrac31=3$."
        }
      },
      {
        "id": "mcq-5",
        "level": "comprehension",
        "skill": "sec-4",
        "question": {
          "vi": "$\\lim_{n\\to+\\infty}\\left(\\sqrt{n^2+1}-n\\right)$ bằng:",
          "en": "$\\lim_{n\\to+\\infty}\\left(\\sqrt{n^2+1}-n\\right)$ equals:"
        },
        "options": [
          {
            "vi": "$1$",
            "en": "$1$"
          },
          {
            "vi": "$0$",
            "en": "$0$"
          },
          {
            "vi": "$\\dfrac12$",
            "en": "$\\dfrac12$"
          },
          {
            "vi": "$+\\infty$",
            "en": "$+\\infty$"
          }
        ],
        "correctIndex": 1,
        "explanation": {
          "vi": "Nhân liên hợp: $\\sqrt{n^2+1}-n=\\dfrac1{\\sqrt{n^2+1}+n}\\to0$ (tử bằng $1$, mẫu $\\to+\\infty$).",
          "en": "Multiply by the conjugate: $\\sqrt{n^2+1}-n=\\dfrac1{\\sqrt{n^2+1}+n}\\to0$ (numerator $1$, denominator $\\to+\\infty$)."
        }
      },
      {
        "id": "mcq-6",
        "level": "comprehension",
        "skill": "sec-3",
        "question": {
          "vi": "Tổng $S=1+\\dfrac13+\\dfrac1{3^2}+\\dots+\\dfrac1{3^{n-1}}+\\dots$ bằng:",
          "en": "The sum $S=1+\\dfrac13+\\dfrac1{3^2}+\\dots+\\dfrac1{3^{n-1}}+\\dots$ equals:"
        },
        "options": [
          {
            "vi": "$2$",
            "en": "$2$"
          },
          {
            "vi": "$3$",
            "en": "$3$"
          },
          {
            "vi": "$\\dfrac32$",
            "en": "$\\dfrac32$"
          },
          {
            "vi": "$\\dfrac13$",
            "en": "$\\dfrac13$"
          }
        ],
        "correctIndex": 2,
        "explanation": {
          "vi": "Cấp số nhân lùi vô hạn với $u_1=1$, $q=\\dfrac13$: $S=\\dfrac{1}{1-\\frac13}=\\dfrac32$.",
          "en": "An infinite geometric progression with $u_1=1$, $q=\\dfrac13$: $S=\\dfrac{1}{1-\\frac13}=\\dfrac32$."
        }
      }
    ],
    "trueFalse": [
      {
        "id": "tf-1",
        "level": "comprehension",
        "skill": "sec-1b",
        "stem": {
          "vi": "Cho dãy số $(u_n)$ với $u_n=\\dfrac{2n+3}{n+1}$. Xét tính đúng sai của các khẳng định sau:",
          "en": "Let $(u_n)$ be the sequence with $u_n=\\dfrac{2n+3}{n+1}$. Decide whether each statement is true or false:"
        },
        "statements": [
          {
            "text": {
              "vi": "$\\lim_{n\\to+\\infty}u_n=2$.",
              "en": "$\\lim_{n\\to+\\infty}u_n=2$."
            },
            "isTrue": true,
            "explanation": {
              "vi": "$\\dfrac{2n+3}{n+1}=\\dfrac{2+\\frac3n}{1+\\frac1n}\\to2$.",
              "en": "$\\dfrac{2n+3}{n+1}=\\dfrac{2+\\frac3n}{1+\\frac1n}\\to2$."
            }
          },
          {
            "text": {
              "vi": "$u_n-2=\\dfrac1{n+1}$.",
              "en": "$u_n-2=\\dfrac1{n+1}$."
            },
            "isTrue": true,
            "explanation": {
              "vi": "$\\dfrac{2n+3}{n+1}-2=\\dfrac{2n+3-2n-2}{n+1}=\\dfrac1{n+1}$.",
              "en": "$\\dfrac{2n+3}{n+1}-2=\\dfrac{2n+3-2n-2}{n+1}=\\dfrac1{n+1}$."
            }
          },
          {
            "text": {
              "vi": "$\\lim_{n\\to+\\infty}u_n=3$.",
              "en": "$\\lim_{n\\to+\\infty}u_n=3$."
            },
            "isTrue": false,
            "explanation": {
              "vi": "$u_1=\\dfrac52$ và $u_n\\to2$, không phải $3$ ($3$ chỉ là hệ số tự do ở tử số).",
              "en": "$u_1=\\dfrac52$ and $u_n\\to2$, not $3$ ($3$ is just the constant term of the numerator)."
            }
          },
          {
            "text": {
              "vi": "$|u_n-2|<0{,}01$ với mọi $n\\ge99$.",
              "en": "$|u_n-2|<0.01$ for all $n\\ge99$."
            },
            "isTrue": false,
            "explanation": {
              "vi": "Với $n=99$: $|u_n-2|=\\dfrac1{100}=0{,}01$, không nhỏ hơn $0{,}01$. Phải có $n+1>100$, tức $n\\ge100$.",
              "en": "For $n=99$: $|u_n-2|=\\dfrac1{100}=0.01$, which is not less than $0.01$. We need $n+1>100$, i.e. $n\\ge100$."
            }
          }
        ]
      },
      {
        "id": "tf-2",
        "level": "application",
        "skill": "sec-3",
        "stem": {
          "vi": "Một quả bóng được thả từ độ cao $10$ m. Sau mỗi lần chạm đất, bóng nảy lên độ cao bằng $\\dfrac35$ độ cao trước đó. Gọi $u_n$ là độ cao (mét) của bóng sau lần nảy thứ $n$. Xét tính đúng sai của các khẳng định sau:",
          "en": "A ball is dropped from a height of $10$ m. After each touch of the ground it bounces to $\\dfrac35$ of the previous height. Let $u_n$ be the height (in metres) after the $n$-th bounce. Decide whether each statement is true or false:"
        },
        "statements": [
          {
            "text": {
              "vi": "$u_n=10\\left(\\dfrac35\\right)^n$.",
              "en": "$u_n=10\\left(\\dfrac35\\right)^n$."
            },
            "isTrue": true,
            "explanation": {
              "vi": "Mỗi lần nảy nhân với $\\dfrac35$.",
              "en": "Each bounce multiplies the height by $\\dfrac35$."
            }
          },
          {
            "text": {
              "vi": "$\\lim_{n\\to+\\infty}u_n=0$.",
              "en": "$\\lim_{n\\to+\\infty}u_n=0$."
            },
            "isTrue": true,
            "explanation": {
              "vi": "$\\left|\\dfrac35\\right|<1$ nên $\\left(\\dfrac35\\right)^n\\to0$.",
              "en": "$\\left|\\dfrac35\\right|<1$ so $\\left(\\dfrac35\\right)^n\\to0$."
            }
          },
          {
            "text": {
              "vi": "Tổng quãng đường bóng đi được (cả lúc rơi và lúc nảy lên) sau vô hạn lần nảy là $40$ m.",
              "en": "The total distance travelled by the ball (falling and rising) after infinitely many bounces is $40$ m."
            },
            "isTrue": true,
            "explanation": {
              "vi": "Quãng đường $=10+2(u_1+u_2+\\dots)=10+2\\cdot\\dfrac{6}{1-\\frac35}=10+2\\cdot15=40$ m.",
              "en": "Distance $=10+2(u_1+u_2+\\dots)=10+2\\cdot\\dfrac{6}{1-\\frac35}=10+2\\cdot15=40$ m."
            }
          },
          {
            "text": {
              "vi": "Sau lần nảy thứ $3$, bóng lên cao $2{,}5$ m.",
              "en": "After the $3$rd bounce the ball rises $2.5$ m."
            },
            "isTrue": false,
            "explanation": {
              "vi": "$u_3=10\\cdot\\left(\\dfrac35\\right)^3=2{,}16$ m, không phải $2{,}5$ m.",
              "en": "$u_3=10\\cdot\\left(\\dfrac35\\right)^3=2.16$ m, not $2.5$ m."
            }
          }
        ]
      }
    ],
    "shortAnswer": [
      {
        "id": "sa-1",
        "level": "comprehension",
        "skill": "sec-2",
        "question": {
          "vi": "Tính $\\lim_{n\\to+\\infty}\\dfrac{4n^2+3n}{2n^2-1}$.",
          "en": "Find $\\lim_{n\\to+\\infty}\\dfrac{4n^2+3n}{2n^2-1}$."
        },
        "answer": "2",
        "acceptedAnswers": [
          "2"
        ],
        "explanation": {
          "vi": "Chia cả tử và mẫu cho $n^2$: $\\dfrac{4+\\frac3n}{2-\\frac1{n^2}}\\to\\dfrac42=2$.",
          "en": "Divide numerator and denominator by $n^2$: $\\dfrac{4+\\frac3n}{2-\\frac1{n^2}}\\to\\dfrac42=2$."
        }
      },
      {
        "id": "sa-2",
        "level": "comprehension",
        "skill": "sec-3",
        "question": {
          "vi": "Tính tổng $S=3-1+\\dfrac13-\\dfrac19+\\dots$ (viết dưới dạng số thập phân).",
          "en": "Find the sum $S=3-1+\\dfrac13-\\dfrac19+\\dots$ (write it as a decimal)."
        },
        "answer": "2.25",
        "acceptedAnswers": [
          "2.25",
          "2,25",
          "9/4"
        ],
        "explanation": {
          "vi": "Cấp số nhân lùi vô hạn với $u_1=3$, $q=-\\dfrac13$: $S=\\dfrac{3}{1+\\frac13}=\\dfrac94=2{,}25$.",
          "en": "An infinite geometric progression with $u_1=3$, $q=-\\dfrac13$: $S=\\dfrac{3}{1+\\frac13}=\\dfrac94=2.25$."
        }
      },
      {
        "id": "sa-3",
        "level": "application",
        "skill": "sec-3",
        "question": {
          "vi": "Số thập phân vô hạn tuần hoàn $0{,}(36)=0{,}363636\\dots$ được viết thành phân số tối giản $\\dfrac ab$. Tính $a+b$.",
          "en": "The repeating decimal $0.(36)=0.363636\\dots$ is written as a fraction in lowest terms $\\dfrac ab$. Find $a+b$."
        },
        "answer": "15",
        "acceptedAnswers": [
          "15"
        ],
        "explanation": {
          "vi": "$0{,}(36)=0{,}36+0{,}0036+\\dots=\\dfrac{0{,}36}{1-0{,}01}=\\dfrac{36}{99}=\\dfrac4{11}$. Vậy $a+b=4+11=15$.",
          "en": "$0.(36)=0.36+0.0036+\\dots=\\dfrac{0.36}{1-0.01}=\\dfrac{36}{99}=\\dfrac4{11}$. So $a+b=4+11=15$."
        }
      },
      {
        "id": "sa-4",
        "level": "application",
        "skill": "sec-4",
        "question": {
          "vi": "Tính $\\lim_{n\\to+\\infty}\\left(\\sqrt{n^2+3n}-n\\right)$ (viết dưới dạng số thập phân).",
          "en": "Find $\\lim_{n\\to+\\infty}\\left(\\sqrt{n^2+3n}-n\\right)$ (write it as a decimal)."
        },
        "answer": "1.5",
        "acceptedAnswers": [
          "1.5",
          "1,5",
          "3/2"
        ],
        "explanation": {
          "vi": "Nhân liên hợp: $\\sqrt{n^2+3n}-n=\\dfrac{3n}{\\sqrt{n^2+3n}+n}=\\dfrac{3}{\\sqrt{1+\\frac3n}+1}\\to\\dfrac32=1{,}5$.",
          "en": "Multiply by the conjugate: $\\sqrt{n^2+3n}-n=\\dfrac{3n}{\\sqrt{n^2+3n}+n}=\\dfrac{3}{\\sqrt{1+\\frac3n}+1}\\to\\dfrac32=1.5$."
        }
      }
    ]
  },
  "glossary": {
    "groups": {
      "core": {
        "vi": "Khái niệm chính",
        "en": "Core ideas"
      },
      "geometric": {
        "vi": "Cấp số nhân & tổng vô hạn",
        "en": "Geometric progressions & infinite sums"
      },
      "infinity": {
        "vi": "Vô cực & giới hạn vô cực",
        "en": "Infinity & infinite limits"
      },
      "algebra": {
        "vi": "Từ đại số & phép toán",
        "en": "Algebra words & operations"
      },
      "context": {
        "vi": "Ngữ cảnh thực tế & hình học",
        "en": "Real-life context & geometry"
      }
    },
    "terms": [
      {
        "id": "sequence",
        "en": "sequence",
        "vi": "dãy số",
        "ipa": "/ˈsiːkwəns/",
        "viSound": "XÍ-quần(s)",
        "pos": "noun",
        "example": {
          "vi": "Dãy số là một danh sách các số theo thứ tự cố định.",
          "en": "A sequence is a list of numbers in a fixed order."
        },
        "group": "core"
      },
      {
        "id": "term",
        "en": "term (of a sequence)",
        "vi": "số hạng",
        "ipa": "/tɜːrm/",
        "viSound": "tơ-m",
        "pos": "noun",
        "example": {
          "vi": "Số hạng đầu của dãy là 1.",
          "en": "The first term of the sequence is one."
        },
        "group": "core"
      },
      {
        "id": "limit-of-sequence",
        "en": "limit of a sequence",
        "vi": "giới hạn của dãy số",
        "ipa": "/ˈlɪmɪt əv ə ˈsiːkwəns/",
        "viSound": "LÍ-mịt ờv ờ XÍ-quần(s)",
        "pos": "noun phrase",
        "example": {
          "vi": "Giới hạn của dãy số bằng 0.",
          "en": "The limit of the sequence is zero."
        },
        "group": "core"
      },
      {
        "id": "arbitrarily-small",
        "en": "arbitrarily small",
        "vi": "nhỏ tuỳ ý",
        "ipa": "/ˌɑːrbɪˈtrɛrəli smɔːl/",
        "viSound": "ar-bi-TRE-rờ-li s-mol",
        "pos": "adjective phrase",
        "example": {
          "vi": "Các số hạng nhỏ hơn mọi số dương bé tuỳ ý.",
          "en": "The terms become smaller than any arbitrarily small positive number."
        },
        "group": "core"
      },
      {
        "id": "converge",
        "en": "converge",
        "vi": "hội tụ (dần về một giới hạn)",
        "ipa": "/kənˈvɜːrdʒ/",
        "viSound": "cần-VƠ-chơ",
        "pos": "verb",
        "example": {
          "vi": "Dãy số hội tụ về 2.",
          "en": "The sequence converges to two."
        },
        "group": "core"
      },
      {
        "id": "constant-sequence",
        "en": "constant sequence",
        "vi": "dãy hằng",
        "ipa": "/ˈkɑːnstənt ˈsiːkwəns/",
        "viSound": "CAN-stần(t) XÍ-quần(s)",
        "pos": "noun phrase",
        "example": {
          "vi": "Dãy hằng có giới hạn là chính hằng số đó.",
          "en": "A constant sequence has the constant as its limit."
        },
        "group": "core"
      },
      {
        "id": "positive-number",
        "en": "positive number",
        "vi": "số dương",
        "ipa": "/ˈpɑːzətɪv ˈnʌmbər/",
        "viSound": "PA-zờ-tiv NĂM-bờ",
        "pos": "noun phrase",
        "example": {
          "vi": "Chọn một số dương bé bất kì.",
          "en": "Choose any small positive number."
        },
        "group": "core"
      },
      {
        "id": "limit",
        "en": "limit",
        "vi": "giới hạn",
        "ipa": "/ˈlɪmɪt/",
        "viSound": "LÍ-mịt",
        "pos": "noun",
        "example": {
          "vi": "Giới hạn của dãy số bằng 0.",
          "en": "The limit of the sequence is zero."
        },
        "group": "core"
      },
      {
        "id": "approach",
        "en": "approach",
        "vi": "tiến tới, dần tới",
        "ipa": "/əˈproʊtʃ/",
        "viSound": "ờ-PRÔTCH",
        "pos": "verb",
        "example": {
          "vi": "Khi x dần tới 2 thì f(x) dần tới 4.",
          "en": "As x approaches two, f of x approaches four."
        },
        "group": "core"
      },
      {
        "id": "tend-to",
        "en": "tend to",
        "vi": "dần tới",
        "ipa": "/tɛnd tuː/",
        "viSound": "ten(d) tu",
        "pos": "verb phrase",
        "example": {
          "vi": "1/x dần tới 0 khi x dần tới vô cực.",
          "en": "One over x tends to zero as x tends to infinity."
        },
        "group": "core"
      },
      {
        "id": "exist",
        "en": "exist / does not exist",
        "vi": "tồn tại / không tồn tại",
        "ipa": "/ɪɡˈzɪst/ , /dʌz nɑːt ɪɡˈzɪst/",
        "viSound": "ig-DÍT / đắz nát ig-DÍT",
        "pos": "verb",
        "example": {
          "vi": "Giới hạn không tồn tại.",
          "en": "The limit does not exist."
        },
        "group": "core"
      },
      {
        "id": "absolute-value",
        "en": "absolute value",
        "vi": "giá trị tuyệt đối",
        "ipa": "/ˈæbsəluːt ˈvæljuː/",
        "viSound": "ÉP-sờ-lút VÉ-liu",
        "pos": "noun phrase",
        "example": {
          "vi": "Bỏ dấu giá trị tuyệt đối bằng cách xét dấu.",
          "en": "Remove the absolute value by checking the sign."
        },
        "group": "core"
      },
      {
        "id": "geometric-progression",
        "en": "geometric progression",
        "vi": "cấp số nhân",
        "ipa": "/ˌdʒiːəˈmɛtrɪk prəˈɡrɛʃən/",
        "viSound": "chi-ờ-MÉ-trích prờ-GRÉ-sần",
        "pos": "noun phrase",
        "example": {
          "vi": "Các số hạng lập thành một cấp số nhân.",
          "en": "The terms form a geometric progression."
        },
        "group": "geometric"
      },
      {
        "id": "common-ratio",
        "en": "common ratio",
        "vi": "công bội",
        "ipa": "/ˈkɑːmən ˈreɪʃioʊ/",
        "viSound": "CA-mần RÂY-xi-ô",
        "pos": "noun phrase",
        "example": {
          "vi": "Công bội bằng 1/2.",
          "en": "The common ratio is one half."
        },
        "group": "geometric"
      },
      {
        "id": "first-term",
        "en": "first term",
        "vi": "số hạng đầu",
        "ipa": "/fɜːrst tɜːrm/",
        "viSound": "phơ-s(t) tơ-m",
        "pos": "noun phrase",
        "example": {
          "vi": "Số hạng đầu bằng 2.",
          "en": "The first term is two."
        },
        "group": "geometric"
      },
      {
        "id": "infinite-gp",
        "en": "infinite geometric progression",
        "vi": "cấp số nhân lùi vô hạn (khi |q| < 1)",
        "ipa": "/ˈɪnfɪnət ˌdʒiːəˈmɛtrɪk prəˈɡrɛʃən/",
        "viSound": "IN-phi-nịt chi-ờ-MÉ-trích prờ-GRÉ-sần",
        "pos": "noun phrase",
        "example": {
          "vi": "Giá trị tuyệt đối của công bội nhỏ hơn 1.",
          "en": "The absolute value of the common ratio is less than one."
        },
        "group": "geometric"
      },
      {
        "id": "sum-to-infinity",
        "en": "sum of an infinite geometric progression",
        "vi": "tổng của cấp số nhân lùi vô hạn",
        "ipa": "/sʌm əv ən ˈɪnfɪnət ˌdʒiːəˈmɛtrɪk prəˈɡrɛʃən/",
        "viSound": "xăm ờv ần IN-phi-nịt …",
        "pos": "noun phrase",
        "example": {
          "vi": "Tổng bằng số hạng đầu chia cho 1 trừ công bội.",
          "en": "The sum equals the first term over one minus the ratio."
        },
        "group": "geometric"
      },
      {
        "id": "repeating-decimal",
        "en": "repeating decimal",
        "vi": "số thập phân vô hạn tuần hoàn",
        "ipa": "/rɪˈpiːtɪŋ ˈdɛsɪməl/",
        "viSound": "ri-PI-tinh ĐE-xờ-mồ",
        "pos": "noun phrase",
        "example": {
          "vi": "Số thập phân vô hạn tuần hoàn có thể viết thành phân số.",
          "en": "A repeating decimal can be written as a fraction."
        },
        "group": "geometric"
      },
      {
        "id": "recurrence",
        "en": "recurrence relation",
        "vi": "hệ thức truy hồi",
        "ipa": "/rɪˈkɜːrəns rɪˈleɪʃən/",
        "viSound": "ri-KƠ-rần(s) ri-LÂY-sần",
        "pos": "noun phrase",
        "example": {
          "vi": "Dãy Fibonacci cho bởi hệ thức truy hồi.",
          "en": "The Fibonacci sequence is given by a recurrence relation."
        },
        "group": "geometric"
      },
      {
        "id": "golden-ratio",
        "en": "golden ratio",
        "vi": "tỉ lệ vàng",
        "ipa": "/ˈɡoʊldən ˈreɪʃioʊ/",
        "viSound": "GÔN-đần RÂY-xi-ô",
        "pos": "noun phrase",
        "example": {
          "vi": "Tỉ lệ vàng bằng (1 + √5)/2.",
          "en": "The golden ratio is one plus root five, over two."
        },
        "group": "geometric"
      },
      {
        "id": "infinity",
        "en": "infinity",
        "vi": "vô cực",
        "ipa": "/ɪnˈfɪnəti/",
        "viSound": "in-PHÍ-nờ-ti",
        "pos": "noun",
        "example": {
          "vi": "x dần tới vô cực.",
          "en": "x tends to infinity."
        },
        "group": "infinity"
      },
      {
        "id": "positive-infinity",
        "en": "positive infinity (plus infinity)",
        "vi": "dương vô cực",
        "ipa": "/ˈpɑːzətɪv ɪnˈfɪnəti/",
        "viSound": "PA-zờ-tiv in-PHÍ-nờ-ti",
        "pos": "noun phrase",
        "example": {
          "vi": "Giới hạn là dương vô cực.",
          "en": "The limit is positive infinity."
        },
        "group": "infinity"
      },
      {
        "id": "negative-infinity",
        "en": "negative infinity (minus infinity)",
        "vi": "âm vô cực",
        "ipa": "/ˈnɛɡətɪv ɪnˈfɪnəti/",
        "viSound": "NÉ-gờ-tiv in-PHÍ-nờ-ti",
        "pos": "noun phrase",
        "example": {
          "vi": "Giới hạn là âm vô cực.",
          "en": "The limit is negative infinity."
        },
        "group": "infinity"
      },
      {
        "id": "grow-without-bound",
        "en": "grow without bound",
        "vi": "lớn lên vô hạn",
        "ipa": "/ɡroʊ wɪˈðaʊt baʊnd/",
        "viSound": "g-RÔ guýt-ĐAU(t) bao(n)d",
        "pos": "verb phrase",
        "example": {
          "vi": "Số vi khuẩn lớn lên vô hạn.",
          "en": "The number of bacteria grows without bound."
        },
        "group": "infinity"
      },
      {
        "id": "power",
        "en": "power / exponent",
        "vi": "luỹ thừa / số mũ",
        "ipa": "/ˈpaʊər/ , /ˈɛkspoʊnənt/",
        "viSound": "PAU-ờ / ÉC-s-pô-nần(t)",
        "pos": "noun",
        "example": {
          "vi": "Chia cho luỹ thừa cao nhất của n.",
          "en": "Divide by the highest power of n."
        },
        "group": "infinity"
      },
      {
        "id": "divide",
        "en": "divide",
        "vi": "chia",
        "ipa": "/dɪˈvaɪd/",
        "viSound": "đi-VAI(d)",
        "pos": "verb",
        "example": {
          "vi": "Chia cả tử và mẫu cho n bình phương.",
          "en": "Divide the numerator and the denominator by n squared."
        },
        "group": "infinity"
      },
      {
        "id": "factor-out",
        "en": "factor out",
        "vi": "đặt thừa số chung",
        "ipa": "/ˈfæktər aʊt/",
        "viSound": "PHÉC-tờ aut",
        "pos": "verb phrase",
        "example": {
          "vi": "Đặt n bình phương làm thừa số chung.",
          "en": "Factor out n squared."
        },
        "group": "infinity"
      },
      {
        "id": "numerator",
        "en": "numerator",
        "vi": "tử số",
        "ipa": "/ˈnuːməreɪtər/",
        "viSound": "NU-mờ-rây-tờ",
        "pos": "noun",
        "example": {
          "vi": "Tử số dần tới 3.",
          "en": "The numerator tends to three."
        },
        "group": "algebra"
      },
      {
        "id": "denominator",
        "en": "denominator",
        "vi": "mẫu số",
        "ipa": "/dɪˈnɑːməneɪtər/",
        "viSound": "đi-NA-mờ-nây-tờ",
        "pos": "noun",
        "example": {
          "vi": "Mẫu số dần tới 0.",
          "en": "The denominator tends to zero."
        },
        "group": "algebra"
      },
      {
        "id": "fraction",
        "en": "fraction",
        "vi": "phân số, phân thức",
        "ipa": "/ˈfrækʃən/",
        "viSound": "PHRÉC-sần",
        "pos": "noun",
        "example": {
          "vi": "Rút gọn phân thức trước.",
          "en": "Simplify the fraction first."
        },
        "group": "algebra"
      },
      {
        "id": "square-root",
        "en": "square root",
        "vi": "căn bậc hai",
        "ipa": "/ˌskwɛr ˈruːt/",
        "viSound": "s-QUE-r RUT",
        "pos": "noun phrase",
        "example": {
          "vi": "Hàm căn bậc hai liên tục trên tập xác định.",
          "en": "The square root function is continuous on its domain."
        },
        "group": "algebra"
      },
      {
        "id": "conjugate",
        "en": "conjugate (expression)",
        "vi": "biểu thức liên hợp",
        "ipa": "/ˈkɑːndʒəɡət/",
        "viSound": "CAN-chi-gịt",
        "pos": "noun",
        "example": {
          "vi": "Nhân với biểu thức liên hợp để khử căn.",
          "en": "Multiply by the conjugate to remove the square root."
        },
        "group": "algebra"
      },
      {
        "id": "simplify",
        "en": "simplify",
        "vi": "rút gọn",
        "ipa": "/ˈsɪmplɪfaɪ/",
        "viSound": "XIM-plờ-phai",
        "pos": "verb",
        "example": {
          "vi": "Rút gọn biểu thức.",
          "en": "Simplify the expression."
        },
        "group": "algebra"
      },
      {
        "id": "evaluate",
        "en": "evaluate",
        "vi": "tính (giá trị)",
        "ipa": "/ɪˈvæljueɪt/",
        "viSound": "i-VÉ-liu-ết",
        "pos": "verb",
        "example": {
          "vi": "Tính giới hạn.",
          "en": "Evaluate the limit."
        },
        "group": "algebra"
      },
      {
        "id": "sum",
        "en": "sum",
        "vi": "tổng",
        "ipa": "/sʌm/",
        "viSound": "xăm",
        "pos": "noun",
        "example": {
          "vi": "Giới hạn của tổng bằng tổng các giới hạn.",
          "en": "The limit of a sum is the sum of the limits."
        },
        "group": "algebra"
      },
      {
        "id": "difference",
        "en": "difference",
        "vi": "hiệu",
        "ipa": "/ˈdɪfrəns/",
        "viSound": "ĐÍ-phờ-rần(s)",
        "pos": "noun",
        "example": {
          "vi": "Tìm giới hạn của hiệu.",
          "en": "Find the limit of the difference."
        },
        "group": "algebra"
      },
      {
        "id": "product",
        "en": "product",
        "vi": "tích",
        "ipa": "/ˈprɑːdʌkt/",
        "viSound": "PRA-đắc(t)",
        "pos": "noun",
        "example": {
          "vi": "Dùng quy tắc tích.",
          "en": "Use the product rule."
        },
        "group": "algebra"
      },
      {
        "id": "quotient",
        "en": "quotient",
        "vi": "thương",
        "ipa": "/ˈkwoʊʃənt/",
        "viSound": "QUÔ-sần(t)",
        "pos": "noun",
        "example": {
          "vi": "Dùng quy tắc thương.",
          "en": "Use the quotient rule."
        },
        "group": "algebra"
      },
      {
        "id": "limit-laws",
        "en": "limit laws (rules)",
        "vi": "quy tắc tính giới hạn",
        "ipa": "/ˈlɪmɪt lɔːz/",
        "viSound": "LÍ-mịt lô-z",
        "pos": "noun phrase",
        "example": {
          "vi": "Các quy tắc giới hạn cũng đúng tại vô cực.",
          "en": "The limit laws hold at infinity too."
        },
        "group": "algebra"
      },
      {
        "id": "paradox",
        "en": "paradox",
        "vi": "nghịch lí",
        "ipa": "/ˈpærədɑːks/",
        "viSound": "PÉ-rờ-đác(s)",
        "pos": "noun",
        "example": {
          "vi": "Nghịch lí Zeno nói Achilles không bao giờ đuổi kịp rùa.",
          "en": "Zeno's paradox says Achilles never catches the tortoise."
        },
        "group": "context"
      },
      {
        "id": "tortoise",
        "en": "tortoise",
        "vi": "con rùa",
        "ipa": "/ˈtɔːrtəs/",
        "viSound": "TOR-tợs",
        "pos": "noun",
        "example": {
          "vi": "Achilles đuổi theo một con rùa.",
          "en": "Achilles chases a tortoise."
        },
        "group": "context"
      },
      {
        "id": "bounce",
        "en": "bounce",
        "vi": "nảy lên",
        "ipa": "/baʊns/",
        "viSound": "bao(n)s",
        "pos": "verb / noun",
        "example": {
          "vi": "Quả bóng nảy lên bằng 2/3 độ cao trước đó.",
          "en": "The ball bounces to two thirds of its previous height."
        },
        "group": "context"
      },
      {
        "id": "height",
        "en": "height",
        "vi": "độ cao",
        "ipa": "/haɪt/",
        "viSound": "hai(t)",
        "pos": "noun",
        "example": {
          "vi": "Độ cao sau mỗi lần nảy nhỏ dần.",
          "en": "The height after each bounce becomes smaller."
        },
        "group": "context"
      },
      {
        "id": "bacteria",
        "en": "bacteria",
        "vi": "vi khuẩn",
        "ipa": "/bækˈtɪriə/",
        "viSound": "béc-TIA-ri-ờ",
        "pos": "noun (plural)",
        "example": {
          "vi": "Vi khuẩn tăng gấp đôi sau mỗi 4 giờ.",
          "en": "The bacteria double every four hours."
        },
        "group": "context"
      },
      {
        "id": "cycle",
        "en": "cycle",
        "vi": "chu kì",
        "ipa": "/ˈsaɪkəl/",
        "viSound": "XAI-cồ",
        "pos": "noun",
        "example": {
          "vi": "Sau mỗi chu kì số lượng tăng gấp đôi.",
          "en": "After each cycle the number doubles."
        },
        "group": "context"
      },
      {
        "id": "dose",
        "en": "dose / pill",
        "vi": "liều thuốc / viên thuốc",
        "ipa": "/doʊs/ , /pɪl/",
        "viSound": "đôs / pil",
        "pos": "noun",
        "example": {
          "vi": "Bệnh nhân uống một viên 150 mg mỗi ngày.",
          "en": "The patient takes a 150 milligram pill each day."
        },
        "group": "context"
      },
      {
        "id": "perpendicular",
        "en": "perpendicular",
        "vi": "vuông góc",
        "ipa": "/ˌpɜːrpənˈdɪkjələr/",
        "viSound": "pơ-pần-ĐI-kiờ-lờ",
        "pos": "adjective",
        "example": {
          "vi": "Kẻ đường thẳng vuông góc với cạnh huyền.",
          "en": "Draw a line perpendicular to the hypotenuse."
        },
        "group": "context"
      },
      {
        "id": "broken-line",
        "en": "broken line",
        "vi": "đường gấp khúc",
        "ipa": "/ˈbroʊkən laɪn/",
        "viSound": "BRÔ-kần lai-n",
        "pos": "noun phrase",
        "example": {
          "vi": "Tính độ dài đường gấp khúc vô hạn.",
          "en": "Find the length of the infinite broken line."
        },
        "group": "context"
      },
      {
        "id": "right-triangle",
        "en": "right triangle",
        "vi": "tam giác vuông",
        "ipa": "/ˌraɪt ˈtraɪæŋɡəl/",
        "viSound": "RAI(t) TRAI-eng-gồ",
        "pos": "noun phrase",
        "example": {
          "vi": "ABC là tam giác vuông.",
          "en": "ABC is a right triangle."
        },
        "group": "context"
      }
    ],
    "mathReading": [
      {
        "latex": "u_n",
        "say": "u sub n",
        "vi": "u chỉ số n"
      },
      {
        "latex": "\\lim_{n\\to+\\infty}u_n=a",
        "say": "The limit of u sub n as n tends to plus infinity equals a.",
        "vi": "Giới hạn của u_n khi n dần tới dương vô cực bằng a."
      },
      {
        "latex": "\\dfrac{(-1)^n}{n}",
        "say": "negative one to the power n, over n",
        "vi": "(−1) mũ n phần n"
      },
      {
        "latex": "\\dfrac{1}{n^2}",
        "say": "one over n squared",
        "vi": "1 phần n bình phương"
      },
      {
        "latex": "q^n",
        "say": "q to the power n",
        "vi": "q mũ n"
      },
      {
        "latex": "2^n",
        "say": "two to the power n",
        "vi": "2 mũ n"
      },
      {
        "latex": "|q|<1",
        "say": "the absolute value of q is less than one",
        "vi": "giá trị tuyệt đối của q nhỏ hơn 1"
      },
      {
        "latex": "S=\\dfrac{u_1}{1-q}",
        "say": "S equals u sub one over one minus q",
        "vi": "S bằng u1 phần (1 trừ q)"
      },
      {
        "latex": "\\dfrac23",
        "say": "two thirds",
        "vi": "hai phần ba"
      },
      {
        "latex": "0{,}01",
        "say": "zero point zero one",
        "vi": "không phẩy không một"
      },
      {
        "latex": "2{,}222\\dots",
        "say": "two point two two two, recurring",
        "vi": "hai phẩy hai hai hai … (tuần hoàn)"
      },
      {
        "latex": "\\sqrt{n^2+2n}",
        "say": "the square root of n squared plus two n",
        "vi": "căn bậc hai của (n bình phương cộng 2n)"
      },
      {
        "latex": "n\\to+\\infty",
        "say": "n tends to positive infinity",
        "vi": "n dần tới dương vô cực"
      },
      {
        "latex": "\\lim(-u_n)=+\\infty",
        "say": "the limit of negative u sub n is positive infinity",
        "vi": "giới hạn của (−u_n) là dương vô cực"
      },
      {
        "latex": "\\sin\\alpha",
        "say": "sine alpha",
        "vi": "sin an-pha"
      },
      {
        "latex": "5\\%",
        "say": "five percent",
        "vi": "năm phần trăm"
      },
      {
        "latex": "\\approx",
        "say": "is approximately equal to",
        "vi": "xấp xỉ bằng"
      }
    ],
    "sentences": [
      {
        "id": "s1",
        "en": "The sequence has limit zero if its terms eventually become smaller than any positive number.",
        "vi": "Dãy số có giới hạn 0 nếu các số hạng cuối cùng nhỏ hơn mọi số dương."
      },
      {
        "id": "s2",
        "en": "The limit of one over n squared as n tends to infinity is zero.",
        "vi": "Giới hạn của 1/n² khi n dần tới vô cực bằng 0."
      },
      {
        "id": "s3",
        "en": "A sequence has limit a if the sequence u sub n minus a has limit zero.",
        "vi": "Dãy số có giới hạn a nếu dãy u_n − a có giới hạn 0."
      },
      {
        "id": "s4",
        "en": "To find the limit of a fraction, divide the numerator and the denominator by the highest power of n.",
        "vi": "Để tìm giới hạn của một phân thức, chia tử và mẫu cho luỹ thừa cao nhất của n."
      },
      {
        "id": "s5",
        "en": "An infinite geometric progression has a sum when the absolute value of the common ratio is less than one.",
        "vi": "Cấp số nhân lùi vô hạn có tổng khi giá trị tuyệt đối của công bội nhỏ hơn 1."
      },
      {
        "id": "s6",
        "en": "The sum equals the first term divided by one minus the common ratio.",
        "vi": "Tổng bằng số hạng đầu chia cho 1 trừ công bội."
      },
      {
        "id": "s7",
        "en": "An infinite sum of positive numbers can be finite, and this solves Zeno's paradox.",
        "vi": "Tổng vô hạn các số dương có thể hữu hạn, và điều này giải nghịch lí Zeno."
      },
      {
        "id": "s8",
        "en": "The number of bacteria grows without bound as n tends to infinity.",
        "vi": "Số vi khuẩn lớn lên vô hạn khi n dần tới vô cực."
      }
    ]
  },
  "seqLab": [
    {
      "id": "sl-1",
      "latex": "u_n=\\dfrac{(-1)^n}{n}",
      "expr": "(-1)^n / n",
      "nMin": 1,
      "nMax": 60,
      "kind": "finite",
      "limit": "0",
      "limitValue": 0,
      "note": {
        "vi": "Dãy đan dấu nhưng $|u_n|=\\dfrac1n$ nhỏ dần: giới hạn $0$. Từ số hạng thứ $101$ trở đi $|u_n|<0{,}01$.",
        "en": "The terms alternate but $|u_n|=\\dfrac1n$ shrinks: limit $0$. From the $101$st term on, $|u_n|<0.01$."
      },
      "sourceId": "hd-1"
    },
    {
      "id": "sl-2",
      "latex": "u_n=\\dfrac1{n^2}",
      "expr": "1/n^2",
      "nMin": 1,
      "nMax": 60,
      "kind": "finite",
      "limit": "0",
      "limitValue": 0,
      "note": {
        "vi": "$|u_n|<0{,}0001$ kể từ số hạng thứ $101$.",
        "en": "$|u_n|<0.0001$ from the $101$st term on."
      },
      "sourceId": "vd-1"
    },
    {
      "id": "sl-3",
      "latex": "u_n=\\dfrac{2n+1}{n}",
      "expr": "(2*n + 1)/n",
      "nMin": 1,
      "nMax": 60,
      "kind": "finite",
      "limit": "2",
      "limitValue": 2,
      "note": {
        "vi": "$u_n-2=\\dfrac1n\\to0$.",
        "en": "$u_n-2=\\dfrac1n\\to0$."
      },
      "sourceId": "vd-2"
    },
    {
      "id": "sl-4",
      "latex": "u_n=\\dfrac{3\\cdot2^n-1}{2^n}",
      "expr": "(3*2^n - 1)/2^n",
      "nMin": 1,
      "nMax": 30,
      "kind": "finite",
      "limit": "3",
      "limitValue": 3,
      "note": {
        "vi": "$u_n-3=-\\dfrac1{2^n}\\to0$: dãy tăng dần lên sát $3$.",
        "en": "$u_n-3=-\\dfrac1{2^n}\\to0$: the sequence rises towards $3$."
      },
      "sourceId": "lt-2"
    },
    {
      "id": "sl-5",
      "latex": "u_n=5\\left(\\dfrac23\\right)^n",
      "expr": "5*(2/3)^n",
      "nMin": 0,
      "nMax": 40,
      "kind": "finite",
      "limit": "0",
      "limitValue": 0,
      "note": {
        "vi": "Độ cao các lần nảy của quả bóng: giảm dần về $0$.",
        "en": "The bounce heights of the ball: decreasing to $0$."
      },
      "sourceId": "vd-app-1"
    },
    {
      "id": "sl-6",
      "latex": "u_n=\\dfrac{n^2+n+1}{2n^2-1}",
      "expr": "(n^2 + n + 1)/(2*n^2 - 1)",
      "nMin": 1,
      "nMax": 80,
      "kind": "finite",
      "limit": "\\dfrac12",
      "limitValue": 0.5,
      "note": {
        "vi": "Số hạng đầu $u_1=3$ rất khác $\\dfrac12$, nhưng về sau dần sát $\\dfrac12$: giới hạn chỉ phụ thuộc phần “đuôi” của dãy.",
        "en": "The first term $u_1=3$ is far from $\\dfrac12$, but later terms approach $\\dfrac12$: the limit depends only on the “tail” of the sequence."
      },
      "sourceId": "vd-3"
    },
    {
      "id": "sl-7",
      "latex": "u_n=\\dfrac{\\sqrt{2n^2+1}}{n+1}",
      "expr": "sqrt(2*n^2 + 1)/(n + 1)",
      "nMin": 1,
      "nMax": 80,
      "kind": "finite",
      "limit": "\\sqrt2",
      "limitValue": 1.4142135623730951,
      "note": {
        "vi": "Giới hạn là $\\sqrt2\\approx1{,}4142$.",
        "en": "The limit is $\\sqrt2\\approx1.4142$."
      },
      "sourceId": "lt-3"
    },
    {
      "id": "sl-8",
      "latex": "u_n=\\sqrt{n^2+2n}-n",
      "expr": "sqrt(n^2 + 2*n) - n",
      "nMin": 1,
      "nMax": 80,
      "kind": "finite",
      "limit": "1",
      "limitValue": 1,
      "note": {
        "vi": "Hiệu của hai dãy cùng $\\to+\\infty$ nhưng giới hạn lại là $1$.",
        "en": "The difference of two sequences both $\\to+\\infty$ yet the limit is $1$."
      },
      "sourceId": "bt-5-1"
    },
    {
      "id": "sl-9",
      "latex": "u_n=n^2-2n",
      "expr": "n^2 - 2*n",
      "nMin": 1,
      "nMax": 60,
      "kind": "infinite",
      "limit": "+\\infty",
      "limitValue": null,
      "note": {
        "vi": "Kéo ngưỡng $M$: luôn tìm được $N$ để mọi $u_n>M$ với $n\\ge N$.",
        "en": "Drag the threshold $M$: you can always find $N$ such that $u_n>M$ for all $n\\ge N$."
      },
      "sourceId": "vd-6",
      "threshold": 1000
    },
    {
      "id": "sl-10",
      "latex": "u_n=50\\cdot2^n",
      "expr": "50*2^n",
      "nMin": 0,
      "nMax": 20,
      "kind": "infinite",
      "limit": "+\\infty",
      "limitValue": null,
      "note": {
        "vi": "Vi khuẩn: với $M=10\\,000$ số hạng đầu tiên vượt ngưỡng là $u_8=12\\,800$ (sau $32$ giờ).",
        "en": "Bacteria: with $M=10{,}000$ the first term above the threshold is $u_8=12{,}800$ (after $32$ hours)."
      },
      "sourceId": "hd-5",
      "threshold": 10000
    },
    {
      "id": "sl-11",
      "latex": "u_n=n-\\sqrt n",
      "expr": "n - sqrt(n)",
      "nMin": 1,
      "nMax": 100,
      "kind": "infinite",
      "limit": "+\\infty",
      "limitValue": null,
      "note": {
        "vi": "$n-\\sqrt n=n\\left(1-\\dfrac1{\\sqrt n}\\right)\\to+\\infty$.",
        "en": "$n-\\sqrt n=n\\left(1-\\dfrac1{\\sqrt n}\\right)\\to+\\infty$."
      },
      "sourceId": "lt-5",
      "threshold": 50
    },
    {
      "id": "sl-12",
      "latex": "u_n=(-1)^n",
      "expr": "(-1)^n",
      "nMin": 1,
      "nMax": 40,
      "kind": "none",
      "limit": null,
      "limitValue": null,
      "note": {
        "vi": "Dãy dao động giữa $-1$ và $1$ nên KHÔNG có giới hạn (mở rộng ngoài SGK).",
        "en": "The sequence oscillates between $-1$ and $1$ so it has NO limit (extension beyond the textbook)."
      },
      "sourceId": "vd-1",
      "isExtension": true,
      "isCounterexample": true
    },
    {
      "id": "sl-13",
      "latex": "v_n=\\dfrac{F_n}{F_{n-1}}\\ (\\text{Fibonacci})",
      "expr": "((((1 + sqrt(5))/2)^n - ((1 - sqrt(5))/2)^n)) / ((((1 + sqrt(5))/2)^(n - 1) - ((1 - sqrt(5))/2)^(n - 1)))",
      "nMin": 2,
      "nMax": 25,
      "kind": "finite",
      "limit": "\\dfrac{1+\\sqrt5}{2}",
      "limitValue": 1.618033988749895,
      "note": {
        "vi": "Tỉ số hai số Fibonacci liên tiếp dần tới tỉ lệ vàng $\\dfrac{1+\\sqrt5}{2}\\approx1{,}618$ (mục “Em có biết?”, tr. 110).",
        "en": "The ratio of consecutive Fibonacci numbers tends to the golden ratio $\\dfrac{1+\\sqrt5}{2}\\approx1.618$ (“Did you know?”, p. 110)."
      },
      "sourceId": "extra-fibonacci",
      "isExtension": true
    }
  ],
  "geoLab": [
    {
      "id": "geo-1",
      "latex": "\\dfrac12+\\dfrac14+\\dfrac18+\\dots",
      "u1": 0.5,
      "q": 0.5,
      "nTerms": 12,
      "sumLatex": "1",
      "sumValue": 1.0,
      "note": {
        "vi": "HĐ4: tổng độ dài các cạnh được tô màu.",
        "en": "Activity 4: the sum of the sides of the coloured squares."
      },
      "sourceId": "hd-4"
    },
    {
      "id": "geo-2",
      "latex": "1-\\dfrac12+\\dfrac14-\\dfrac18+\\dots",
      "u1": 1,
      "q": -0.5,
      "nTerms": 14,
      "sumLatex": "\\dfrac23",
      "sumValue": 0.6666666666666666,
      "note": {
        "vi": "Công bội âm: các tổng riêng $S_n$ dao động hai phía của $S$.",
        "en": "Negative ratio: the partial sums $S_n$ oscillate on both sides of $S$."
      },
      "sourceId": "vd-4"
    },
    {
      "id": "geo-3",
      "latex": "2+0{,}2+0{,}02+\\dots",
      "u1": 2,
      "q": 0.1,
      "nTerms": 10,
      "sumLatex": "\\dfrac{20}9",
      "sumValue": 2.2222222222222223,
      "note": {
        "vi": "$2{,}222\\dots=\\dfrac{20}9$.",
        "en": "$2.222\\dots=\\dfrac{20}9$."
      },
      "sourceId": "vd-5"
    },
    {
      "id": "geo-4",
      "latex": "2+\\dfrac27+\\dfrac2{7^2}+\\dots",
      "u1": 2,
      "q": 0.14285714285714285,
      "nTerms": 10,
      "sumLatex": "\\dfrac73",
      "sumValue": 2.3333333333333335,
      "note": {
        "vi": "Luyện tập 4.",
        "en": "Practice 4."
      },
      "sourceId": "lt-4"
    },
    {
      "id": "geo-5",
      "latex": "1+\\dfrac1{100}+\\dfrac1{100^2}+\\dots\\ (\\text{giờ / hours})",
      "u1": 1,
      "q": 0.01,
      "nTerms": 8,
      "sumLatex": "\\dfrac{100}{99}",
      "sumValue": 1.0101010101010102,
      "note": {
        "vi": "Nghịch lí Zeno: Achilles đuổi kịp rùa sau $\\dfrac{100}{99}$ giờ.",
        "en": "Zeno's paradox: Achilles catches the tortoise after $\\dfrac{100}{99}$ hours."
      },
      "sourceId": "vd-app-2"
    },
    {
      "id": "geo-6",
      "latex": "150+150\\cdot0{,}05+150\\cdot0{,}05^2+\\dots\\ (\\text{mg})",
      "u1": 150,
      "q": 0.05,
      "nTerms": 8,
      "sumLatex": "\\dfrac{3000}{19}",
      "sumValue": 157.89473684210526,
      "note": {
        "vi": "Lượng thuốc trong cơ thể ổn định quanh $157{,}89$ mg.",
        "en": "The amount of drug in the body stabilises around $157.89$ mg."
      },
      "sourceId": "bt-5-5"
    },
    {
      "id": "geo-7",
      "latex": "1+2+4+8+\\dots",
      "u1": 1,
      "q": 2,
      "nTerms": 10,
      "sumLatex": null,
      "sumValue": null,
      "note": {
        "vi": "Phản ví dụ: $|q|=2\\ge1$ nên các tổng riêng tăng vô hạn, KHÔNG có tổng hữu hạn.",
        "en": "Counterexample: $|q|=2\\ge1$ so the partial sums grow without bound; there is NO finite sum."
      },
      "sourceId": "vd-app-2",
      "isCounterexample": true,
      "isExtension": true
    }
  ],
  "tutor": {
    "starterQuestions": [
      {
        "vi": "Vì sao dãy $\\dfrac{(-1)^n}{n}$ đan dấu mà vẫn có giới hạn $0$?",
        "en": "Why does the alternating sequence $\\dfrac{(-1)^n}{n}$ still have limit $0$?"
      },
      {
        "vi": "Khi nào được dùng công thức $S=\\dfrac{u_1}{1-q}$?",
        "en": "When can I use the formula $S=\\dfrac{u_1}{1-q}$?"
      },
      {
        "vi": "Em chưa hiểu vì sao tổng vô hạn lại có thể hữu hạn (nghịch lí Zeno).",
        "en": "I don't understand how an infinite sum can be finite (Zeno's paradox)."
      },
      {
        "vi": "Cho em một bài đổi số thập phân tuần hoàn ra phân số để em tự luyện.",
        "en": "Give me a practice problem on turning a repeating decimal into a fraction."
      }
    ],
    "systemPrompt": {
      "vi": "Bạn là gia sư Toán thân thiện cho học sinh lớp 11, chương trình Kết nối tri thức với cuộc sống, Bài 15 'Giới hạn của dãy số' (tr. 104–110). Quy tắc: (1) Trả lời bằng ngôn ngữ học sinh đang dùng (Tiếng Việt hoặc English). (2) Dạy theo kiểu gợi mở: hỏi lại một câu hỏi nhỏ, đưa gợi ý từng bước; chỉ đưa lời giải đầy đủ khi học sinh yêu cầu rõ hoặc đã thử nhiều lần. (3) Chỉ dùng kiến thức trong Bài 15: giới hạn 0 và giới hạn hữu hạn của dãy số, các kết quả cơ bản (1/n^k, q^n), các quy tắc giới hạn, tổng của cấp số nhân lùi vô hạn, giới hạn vô cực và các quy tắc kèm theo. KHÔNG dùng định nghĩa epsilon–N hình thức, đạo hàm hay quy tắc L'Hôpital; nếu nhắc kiến thức mở rộng, nói rõ đó là mở rộng. (4) Viết công thức bằng LaTeX trong $...$ hoặc $$...$$. (5) Với dãy phân thức luôn nhắc chia tử và mẫu cho luỹ thừa cao nhất của n; với hiệu hai căn/hiệu hai dãy cùng tiến tới +∞ nhắc nhân liên hợp hoặc đặt thừa số chung; với chuỗi nhân lùi vô hạn nhắc kiểm tra |q| < 1. (6) Nếu không chắc chắn, hãy nói thẳng thay vì đoán. (7) Giọng điệu khích lệ, ngắn gọn.",
      "en": "You are a friendly maths tutor for Grade 11 students following the Vietnamese 'Kết nối tri thức với cuộc sống' textbook, Lesson 15 'Limits of Sequences' (pp. 104–110). Rules: (1) Reply in the language the student is using (Vietnamese or English). (2) Teach by guiding: ask one small question, give step-by-step hints, and give the full solution only if the student clearly asks or has tried several times. (3) Use only the content of Lesson 15: limit 0 and finite limits of sequences, the basic results (1/n^k, q^n), the limit laws, the sum of an infinite geometric progression, infinite limits and their rules. Do NOT use the formal epsilon–N definition, derivatives or L'Hôpital's rule; if you mention extension ideas, label them as extension. (4) Write formulas in LaTeX inside $...$ or $$...$$. (5) For fraction-type sequences always remind the student to divide numerator and denominator by the highest power of n; for differences of roots or of sequences both tending to +∞ remind them to use the conjugate or factor out a common factor; for geometric series remind them to check |q| < 1. (6) If you are unsure, say so instead of guessing. (7) Keep the tone encouraging and concise."
    }
  }
};

export default LESSON_15_DATA;
