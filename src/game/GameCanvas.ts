import * as PIXI from 'pixi.js';
import socketService from '../services/socket';
import { useGameStore } from '../store/useGameStore';
import { Player } from '../types';

export default class GameCanvas {
  private app: PIXI.Application;
  private players: Map<string, PIXI.Container> = new Map();
  private localPlayer: PIXI.Container | null = null;
  private keys: { [key: string]: boolean } = {};
  private moveSpeed = 3;
  private localPlayerId: string = '';

  constructor(container: HTMLElement) {
    // Initialize PixiJS app
    this.app = new PIXI.Application();

    // Initialize the app
    this.init(container);
  }

  private async init(container: HTMLElement) {
    await this.app.init({
      width: container.clientWidth,
      height: container.clientHeight,
      backgroundColor: 0x8fbc8f,
      antialias: true
    });

    container.appendChild(this.app.canvas as HTMLCanvasElement);

    // Draw simple grid background
    this.drawBackground();

    // Setup keyboard controls
    this.setupKeyboard();

    // Setup game loop
    this.app.ticker.add(() => this.gameLoop());

    // Setup socket listeners
    this.setupSocketListeners();

    // Handle window resize
    window.addEventListener('resize', () => this.handleResize(container));
  }

  private drawBackground() {
    const graphics = new PIXI.Graphics();
    const gridSize = 50;
    const width = this.app.screen.width;
    const height = this.app.screen.height;

    graphics.lineStyle(1, 0x7caf7c, 0.3);

    // Draw vertical lines
    for (let x = 0; x < width; x += gridSize) {
      graphics.moveTo(x, 0);
      graphics.lineTo(x, height);
    }

    // Draw horizontal lines
    for (let y = 0; y < height; y += gridSize) {
      graphics.moveTo(0, y);
      graphics.lineTo(width, y);
    }

    graphics.stroke();
    this.app.stage.addChild(graphics);
  }

  private setupKeyboard() {
    window.addEventListener('keydown', (e) => {
      this.keys[e.key.toLowerCase()] = true;
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.key.toLowerCase()] = false;
    });
  }

  private setupSocketListeners() {
    // When we receive the list of existing players
    socketService.onPlayersList((players: Player[]) => {
      players.forEach((player) => {
        if (player.id !== this.localPlayerId) {
          this.addPlayer(player);
        }
      });
    });

    // When a new player joins
    socketService.onPlayerJoined((player: Player) => {
      this.addPlayer(player);
      useGameStore.getState().addPlayer(player);
    });

    // When a player moves
    socketService.onPlayerMoved((data) => {
      this.updatePlayerPosition(data.id, data.position);
      useGameStore.getState().updatePlayerPosition(data.id, data.position);
    });

    // When a player leaves
    socketService.onPlayerLeft((data) => {
      this.removePlayer(data.id);
      useGameStore.getState().removePlayer(data.id);
    });
  }

  private createPlayerSprite(player: Player): PIXI.Container {
    const container = new PIXI.Container();

    // Create simple character representation
    const body = new PIXI.Graphics();

    // Body (circle)
    body.circle(0, 0, 20);
    body.fill(parseInt(player.avatar.skinColor.replace('#', '0x')));

    // Head
    body.circle(0, -25, 15);
    body.fill(parseInt(player.avatar.skinColor.replace('#', '0x')));

    // Hair
    body.circle(0, -32, 12);
    body.fill(parseInt(player.avatar.hairColor.replace('#', '0x')));

    container.addChild(body);

    // Name label
    const nameText = new PIXI.Text({
      text: player.username,
      style: {
        fontSize: 14,
        fill: 0xffffff,
        stroke: { color: 0x000000, width: 3 }
      }
    });
    nameText.anchor.set(0.5);
    nameText.position.set(0, 40);
    container.addChild(nameText);

    container.position.set(player.position.x, player.position.y);

    return container;
  }

  private addPlayer(player: Player) {
    if (!this.players.has(player.id)) {
      const sprite = this.createPlayerSprite(player);
      this.players.set(player.id, sprite);
      this.app.stage.addChild(sprite);
    }
  }

  private removePlayer(id: string) {
    const sprite = this.players.get(id);
    if (sprite) {
      this.app.stage.removeChild(sprite);
      this.players.delete(id);
    }
  }

  private updatePlayerPosition(id: string, position: { x: number; y: number }) {
    const sprite = this.players.get(id);
    if (sprite) {
      sprite.position.set(position.x, position.y);
    }
  }

  private gameLoop() {
    if (!this.localPlayer) return;

    let moved = false;
    const oldX = this.localPlayer.position.x;
    const oldY = this.localPlayer.position.y;

    // Handle movement
    if (this.keys['w'] || this.keys['arrowup']) {
      this.localPlayer.position.y -= this.moveSpeed;
      moved = true;
    }
    if (this.keys['s'] || this.keys['arrowdown']) {
      this.localPlayer.position.y += this.moveSpeed;
      moved = true;
    }
    if (this.keys['a'] || this.keys['arrowleft']) {
      this.localPlayer.position.x -= this.moveSpeed;
      moved = true;
    }
    if (this.keys['d'] || this.keys['arrowright']) {
      this.localPlayer.position.x += this.moveSpeed;
      moved = true;
    }

    // Boundary checking
    const margin = 30;
    this.localPlayer.position.x = Math.max(
      margin,
      Math.min(this.app.screen.width - margin, this.localPlayer.position.x)
    );
    this.localPlayer.position.y = Math.max(
      margin,
      Math.min(this.app.screen.height - margin, this.localPlayer.position.y)
    );

    // Send position to server if moved
    if (moved && (oldX !== this.localPlayer.position.x || oldY !== this.localPlayer.position.y)) {
      socketService.movePlayer({
        x: this.localPlayer.position.x,
        y: this.localPlayer.position.y
      });
    }
  }

  public setLocalPlayer(player: Player) {
    this.localPlayerId = player.id;
    this.localPlayer = this.createPlayerSprite(player);
    this.app.stage.addChild(this.localPlayer);
  }

  private handleResize(container: HTMLElement) {
    this.app.renderer.resize(container.clientWidth, container.clientHeight);
  }

  public destroy() {
    window.removeEventListener('keydown', () => {});
    window.removeEventListener('keyup', () => {});
    window.removeEventListener('resize', () => {});
    this.app.destroy(true, { children: true });
  }
}
