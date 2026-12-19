import tkinter as tk
root=tk.Tk()
root.title("Simple Form")
root.geometry("500x400")
tk.Label(root,text="Issue Book").pack()

tk.Label(root,text="Name").pack()
tk.Entry(root).pack()

tk.Label(root,text="Scholar ID").pack()
tk.Entry(root).pack()

tk.Label(root,text="Book ID").pack()
tk.Entry(root).pack()

tk.Label(root,text="Book Titel").pack()
tk.Entry(root).pack()

tk.Button(root,text="Save").pack()


root.mainloop()