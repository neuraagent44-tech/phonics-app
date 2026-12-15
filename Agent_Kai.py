import tkinter as tk


class CalculatorApp:
    """Графический калькулятор с современным дизайном на встроенной библиотеке tkinter."""

    def __init__(self, root):
        self.root = root
        self.root.title("Калькулятор Kai")
        self.root.geometry("340x540")
        self.root.resizable(False, False)
        self.root.configure(bg="#121212")

        # Цветовая палитра
        self.bg_color = "#121212"
        self.display_bg = "#1e1e1e"
        self.display_fg = "#ffffff"
        self.num_btn_bg = "#2d2d2d"
        self.num_btn_fg = "#ffffff"
        self.op_btn_bg = "#3a3a3a"
        self.op_btn_fg = "#ffffff"
        self.eq_btn_bg = "#007acc"
        self.eq_btn_fg = "#ffffff"
        self.del_btn_bg = "#3a3a3a"
        self.del_btn_fg = "#ff6b6b"

        self.font_display = ("Segoe UI", 30, "bold")
        self.font_btn = ("Segoe UI", 15, "bold")

        self._create_display()
        self._create_buttons()
        self._bind_keyboard()

    # ------------------------------------------------------------------ #
    # Виджеты
    # ------------------------------------------------------------------ #
    def _create_display(self):
        display_frame = tk.Frame(self.root, bg=self.bg_color, padx=15, pady=20)
        display_frame.pack(fill=tk.BOTH)

        self.result_var = tk.StringVar(value="0")
        self.display = tk.Entry(
            display_frame,
            textvariable=self.result_var,
            font=self.font_display,
            bg=self.display_bg,
            fg=self.display_fg,
            bd=0,
            relief=tk.FLAT,
            justify=tk.RIGHT,
            insertbackground=self.display_fg,
            readonlybackground=self.display_bg,
        )
        self.display.pack(fill=tk.BOTH, expand=True, ipady=12)
        self.display.config(state="readonly")

    def _create_buttons(self):
        btn_frame = tk.Frame(self.root, bg=self.bg_color, padx=15, pady=10)
        btn_frame.pack(fill=tk.BOTH, expand=True)

        for i in range(5):
            btn_frame.rowconfigure(i, weight=1, uniform="row")
        for i in range(4):
            btn_frame.columnconfigure(i, weight=1, uniform="col")

        buttons = [
            ("C", 0, 0, "clear", self.del_btn_bg, self.del_btn_fg),
            ("⌫", 0, 1, "backspace", self.del_btn_bg, self.del_btn_fg),
            ("%", 0, 2, "op", self.op_btn_bg, self.op_btn_fg),
            ("÷", 0, 3, "op", self.op_btn_bg, self.op_btn_fg),

            ("7", 1, 0, "num", self.num_btn_bg, self.num_btn_fg),
            ("8", 1, 1, "num", self.num_btn_bg, self.num_btn_fg),
            ("9", 1, 2, "num", self.num_btn_bg, self.num_btn_fg),
            ("×", 1, 3, "op", self.op_btn_bg, self.op_btn_fg),

            ("4", 2, 0, "num", self.num_btn_bg, self.num_btn_fg),
            ("5", 2, 1, "num", self.num_btn_bg, self.num_btn_fg),
            ("6", 2, 2, "num", self.num_btn_bg, self.num_btn_fg),
            ("−", 2, 3, "op", self.op_btn_bg, self.op_btn_fg),

            ("1", 3, 0, "num", self.num_btn_bg, self.num_btn_fg),
            ("2", 3, 1, "num", self.num_btn_bg, self.num_btn_fg),
            ("3", 3, 2, "num", self.num_btn_bg, self.num_btn_fg),
            ("+", 3, 3, "op", self.op_btn_bg, self.op_btn_fg),

            ("+/-", 4, 0, "sign", self.num_btn_bg, self.num_btn_fg),
            ("0", 4, 1, "num", self.num_btn_bg, self.num_btn_fg),
            (".", 4, 2, "num", self.num_btn_bg, self.num_btn_fg),
            ("=", 4, 3, "equal", self.eq_btn_bg, self.eq_btn_fg),
        ]

        for text, row, col, btype, bg, fg in buttons:
            cmd = lambda t=text, bt=btype: self.on_button(t, bt)
            btn = tk.Button(
                btn_frame,
                text=text,
                font=self.font_btn,
                bg=bg,
                fg=fg,
                activebackground=self._lighten_color(bg),
                activeforeground=fg,
                bd=0,
                relief=tk.FLAT,
                cursor="hand2",
                command=cmd,
            )
            btn.grid(row=row, column=col, sticky="nsew", padx=5, pady=5)

    @staticmethod
    def _lighten_color(hex_color):
        """Лёгкое осветление цвета для эффекта наведения."""
        hex_color = hex_color.lstrip("#")
        rgb = tuple(int(hex_color[i:i + 2], 16) for i in (0, 2, 4))
        rgb = tuple(min(255, c + 30) for c in rgb)
        return "#{:02x}{:02x}{:02x}".format(*rgb)


    # ------------------------------------------------------------------ #
    # Клавиатура
    # ------------------------------------------------------------------ #
    def _bind_keyboard(self):
        self.root.bind("<Key>", self.on_key_press)
        self.root.bind("<Return>", lambda e: self.on_button("=", "equal"))
        self.root.bind("<KP_Enter>", lambda e: self.on_button("=", "equal"))
        self.root.bind("<BackSpace>", lambda e: self.on_button("⌫", "backspace"))
        self.root.bind("<Delete>", lambda e: self.on_button("C", "clear"))
        self.root.bind("<Escape>", lambda e: self.on_button("C", "clear"))

        for key in "0123456789":
            self.root.bind(key, lambda e, k=key: self.on_button(k, "num"))
        for key in "+-*/.":
            self.root.bind(key, lambda e, k=key: self.on_button(k, "op"))
        self.root.bind("<percent>", lambda e: self.on_button("%", "op"))

    def on_key_press(self, event):
        """Запрещаем прямой ввод недопустимых символов в поле ввода."""
        if event.char in "0123456789.+-*/%":
            return "break"
        return None

    # ------------------------------------------------------------------ #
    # Логика калькулятора
    # ------------------------------------------------------------------ #
    def on_button(self, text, btype):
        if btype == "num":
            self._on_number(text)
        elif btype == "op":
            self._on_operator(text)
        elif btype == "clear":
            self._on_clear()
        elif btype == "backspace":
            self._on_backspace()
        elif btype == "equal":
            self._on_equal()
        elif btype == "sign":
            self._on_sign()

    def _on_number(self, char):
        if self.result_var.get() == "Ошибка":
            self._on_clear()
        current = self.result_var.get()
        if current == "0" and char != ".":
            self.result_var.set(char)
        else:
            self.result_var.set(current + char)

    def _on_operator(self, char):
        if self.result_var.get() == "Ошибка":
            return
        current = self.result_var.get()
        if current and current[-1] in "+-*/%":
            current = current[:-1]
        op_map = {"÷": "/", "×": "*", "−": "-"}
        char = op_map.get(char, char)
        self.result_var.set(current + char)

    def _on_clear(self):
        self.result_var.set("0")

    def _on_backspace(self):
        current = self.result_var.get()
        if current == "Ошибка":
            self._on_clear()
            return
        if len(current) > 1:
            self.result_var.set(current[:-1])
        else:
            self.result_var.set("0")

    def _on_sign(self):
        current = self.result_var.get()
        if current == "Ошибка" or current == "0":
            return
        if current.startswith("-"):
            self.result_var.set(current[1:])
        else:
            self.result_var.set("-" + current)

    def _on_equal(self):
        expr = self.result_var.get()
        if expr == "Ошибка":
            return

        expr = expr.replace("÷", "/").replace("×", "*").replace("−", "-")

        if expr and expr[-1] in "+-*/%":
            expr = expr[:-1]
        if not expr:
            return

        try:
            result = eval(expr, {"__builtins__": None}, {})
            if isinstance(result, float):
                if result.is_integer():
                    result = int(result)
                else:
                    result = round(result, 10)
            self.result_var.set(str(result))
        except ZeroDivisionError:
            self.result_var.set("Ошибка: деление на 0")
        except Exception:
            self.result_var.set("Ошибка")

    def run(self):
        self.root.mainloop()


if __name__ == "__main__":
    root = tk.Tk()
    app = CalculatorApp(root)
    app.run()
