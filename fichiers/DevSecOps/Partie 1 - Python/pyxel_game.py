import pyxel
import random


class JeuDonjon:
    def __init__(self):
        pyxel.init(200, 150, title="Exploration du Donjon")
        self.reset()
        pyxel.run(self.update, self.draw)

    def reset(self):
        self.etape = 0
        self.pv_joueur = 100

        # Variables des 3 salles
        self.squelette_pv = 10
        self.squelette_fini = False
        self.squelette_vaincu = False
        self.code_porte = random.randint(1, 10)
        self.tentative = 5
        self.porte_ouverte = False
        self.golem_pv = 50

        # Animations fluides et textes
        self.x_joueur = -20.0
        self.golem_pv_visuel = 50.0
        self.flash = 0
        self.msg1 = "Bienvenue dans le donjon !"
        self.msg2 = "Appuie sur ESPACE pour entrer"

    def etiquette(self, x, y, w, h, texte, col=5):
        pyxel.rect(x, y, w, h, col)
        pyxel.rectb(x, y, w, h, 7)
        pyxel.text(x + (w - len(texte) * 4) // 2, y + (h - 5) // 2, texte, 7)

    def aller_salle_1(self):
        self.etape = 1
        self.x_joueur = -15
        self.msg1 = "Salle 1 : Un Squelette (10 PV) !"
        self.msg2 = "Attaque-le pour passer."

    def action_salle_1(self):
        if not self.squelette_fini:
            attaque = random.randint(5, 15)
            self.squelette_fini = True
            self.flash = 8
            if attaque >= self.squelette_pv:
                self.squelette_vaincu = True
                self.msg1 = f"Attaque {attaque} : Squelette vaincu !"
                self.msg2 = "La voie est libre !"
            else:
                self.msg1 = f"Attaque {attaque} : Il se moque de toi..."
                self.msg2 = "Mais tu reussis a passer !"
        else:
            self.etape = 2
            self.x_joueur = -15
            self.msg1 = "Salle 2 : La Porte Verrouillee"
            self.msg2 = "Fleches : choisir | ESPACE : ouvrir"

    def tester_porte(self):
        if self.tentative < self.code_porte:
            self.msg2 = f"{self.tentative} : Trop petit !"
        elif self.tentative > self.code_porte:
            self.msg2 = f"{self.tentative} : Trop grand !"
        else:
            self.porte_ouverte = True
            self.msg2 = "Clic ! La porte s'ouvre !"

    def aller_salle_3(self):
        self.etape = 3
        self.x_joueur = -15
        self.msg1 = "Salle 3 : Le Golem (50 PV) !"
        self.msg2 = "Touches 1, 2 ou 3 pour attaquer :"

    def attaquer_golem(self, nom, degats):
        self.golem_pv = max(0, self.golem_pv - degats)
        self.pv_joueur = max(0, self.pv_joueur - 7)
        self.flash = 8
        self.msg1 = f"{nom} : -{degats} PV au Golem !"
        self.msg2 = f"Le Golem riposte (-7 PV). PV: {self.pv_joueur}"
        if self.golem_pv == 0 or self.pv_joueur == 0:
            self.etape = 4
            self.msg1 = "VICTOIRE ! Golem KO !" if self.pv_joueur > 0 else "DEFAITE... Vaincu !"
            self.msg2 = f"PV restants : {self.pv_joueur}"

    def update(self):
        cible_x = 45 if self.etape in (1, 2, 3) else 92
        self.x_joueur += (cible_x - self.x_joueur) * 0.15
        self.golem_pv_visuel += (self.golem_pv - self.golem_pv_visuel) * 0.2
        if self.flash > 0:
            self.flash -= 1

        valider = pyxel.btnp(pyxel.KEY_SPACE) or pyxel.btnp(pyxel.KEY_RETURN)
        if self.etape == 0 and valider:
            self.aller_salle_1()
        elif self.etape == 1 and valider:
            self.action_salle_1()
        elif self.etape == 2:
            if not self.porte_ouverte:
                if pyxel.btnp(pyxel.KEY_UP) or pyxel.btnp(pyxel.KEY_RIGHT):
                    self.tentative = self.tentative % 10 + 1
                elif pyxel.btnp(pyxel.KEY_DOWN) or pyxel.btnp(pyxel.KEY_LEFT):
                    self.tentative = 10 if self.tentative == 1 else self.tentative - 1
                elif valider:
                    self.tester_porte()
            elif valider:
                self.aller_salle_3()
        elif self.etape == 3:
            if pyxel.btnp(pyxel.KEY_1):
                self.attaquer_golem("Epee", random.randint(10, 14))
            elif pyxel.btnp(pyxel.KEY_2):
                self.attaquer_golem("Dague", random.randint(2, 22))
            elif pyxel.btnp(pyxel.KEY_3):
                self.attaquer_golem("Boule de feu", random.choice([0, 20]))
        elif self.etape == 4 and (valider or pyxel.btnp(pyxel.KEY_R)):
            self.reset()

    def draw(self):
        pyxel.cls(1)
        pyxel.rect(0, 0, 200, 14, 0)
        pyxel.rect(0, 82, 200, 12, 5)
        pyxel.text(6, 4, f"SALLE {min(self.etape, 3)}/3", 10)
        pyxel.text(156, 4, f"PV:{self.pv_joueur}", 8 if self.pv_joueur < 30 else 11)

        hx = int(self.x_joueur)
        hy = 64 + (pyxel.frame_count // 12) % 2
        pyxel.rect(hx, hy, 10, 12, 12)
        pyxel.rect(hx + 1, hy - 6, 8, 6, 15)
        pyxel.rect(hx, hy + 12, 10, 6, 4)
        pyxel.line(hx + 11, hy + 8, hx + 17, hy, 7)

        if self.etape == 1:
            if not self.squelette_vaincu:
                col = 8 if self.flash > 0 else 7
                pyxel.rect(140, 62, 10, 14, col)
                pyxel.rect(141, 55, 8, 7, col)
            else:
                pyxel.rect(136, 78, 18, 4, 7)
        elif self.etape == 2:
            pyxel.rectb(134, 46, 26, 36, 6)
            pyxel.rect(136, 48, 22, 34, 0 if self.porte_ouverte else 4)
        elif self.etape == 3:
            col = 8 if self.flash > 0 else 6
            pyxel.rect(132, 46, 28, 36, col)
            pyxel.rect(138, 36, 16, 10, col)
            pyxel.rect(130, 26, 32, 4, 0)
            pyxel.rect(130, 26, int(32 * self.golem_pv_visuel / 50), 4, 8)

        pyxel.rect(4, 96, 192, 50, 0)
        pyxel.rectb(4, 96, 192, 50, 7)
        pyxel.text(10, 102, self.msg1, 10)
        pyxel.text(10, 112, self.msg2, 7)

        if self.etape == 0:
            self.etiquette(45, 124, 110, 16, "[ESPACE] JOUER", 3)
        elif self.etape == 1:
            txt = "[ESPACE] CONTINUER" if self.squelette_fini else "[ESPACE] ATTAQUER"
            self.etiquette(45, 124, 110, 16, txt, 3 if self.squelette_fini else 8)
        elif self.etape == 2:
            if not self.porte_ouverte:
                self.etiquette(22, 124, 72, 16, f"< Code: {self.tentative} >", 5)
                self.etiquette(104, 124, 74, 16, "[ESPACE] OUVRIR", 3)
            else:
                self.etiquette(45, 124, 110, 16, "[ESPACE] SALLE 3", 3)
        elif self.etape == 3:
            self.etiquette(10, 124, 54, 16, "[1] Epee", 5)
            self.etiquette(73, 124, 54, 16, "[2] Dague", 5)
            self.etiquette(136, 124, 54, 16, "[3] Feu", 8)
        elif self.etape == 4:
            self.etiquette(45, 124, 110, 16, "[R] REJOUER", 2)

JeuDonjon()