import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

interface Props {
  experiment: "pendulum" | "projectile";
  running: boolean;
  time: number;
  length: number;
  angle: number;
  speed: number;
  launchAngle: number;
  gravity: number;
}

export default function Scene3D({ experiment, running, time, length, angle, speed, launchAngle, gravity }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const state = useRef({ experiment, running, time, length, angle, speed, launchAngle, gravity });
  useEffect(() => { state.current = { experiment, running, time, length, angle, speed, launchAngle, gravity }; }, [experiment, running, time, length, angle, speed, launchAngle]);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#101a2d");
    scene.fog = new THREE.Fog("#101a2d", 14, 34);

    const camera = new THREE.PerspectiveCamera(42, element.clientWidth / element.clientHeight, 0.1, 100);
    camera.position.set(7.5, 6.5, 9);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(element.clientWidth, element.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    element.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight("#b9d7ff", "#243047", 2.0));
    const key = new THREE.DirectionalLight("#ffffff", 3.2);
    key.position.set(4, 9, 5); key.castShadow = true; scene.add(key);

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshStandardMaterial({ color: "#182943", roughness: 0.88 }));
    floor.rotation.x = -Math.PI / 2; floor.position.y = -0.04; floor.receiveShadow = true; scene.add(floor);
    const grid = new THREE.GridHelper(30, 60, "#31516d", "#203a55"); grid.position.y = -0.025; scene.add(grid);

    const platform = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.35, 3.4), new THREE.MeshStandardMaterial({ color: "#263d59", metalness: 0.35, roughness: 0.55 }));
    platform.position.set(0, 0.18, 0); platform.castShadow = true; platform.receiveShadow = true; scene.add(platform);

    const metal = new THREE.MeshStandardMaterial({ color: "#91a8c0", metalness: 0.78, roughness: 0.28 });
    const accent = new THREE.MeshStandardMaterial({ color: "#42d9c8", emissive: "#0a615b", emissiveIntensity: 0.35, metalness: 0.3, roughness: 0.3 });
    const ballMat = new THREE.MeshStandardMaterial({ color: "#ffb65c", metalness: 0.25, roughness: 0.24 });
    const rodMat = new THREE.MeshStandardMaterial({ color: "#d6e5f4", metalness: 0.8, roughness: 0.25 });

    const pivot = new THREE.Group(); pivot.position.set(0, 3.55, 0); scene.add(pivot);
    const beam = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.16, 0.18), metal); beam.position.set(0, 3.82, 0); scene.add(beam);
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.65, 0.18), metal); stand.position.set(0, 1.98, 0); scene.add(stand);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.15, 0.8), metal); foot.position.set(0, 0.42, 0); scene.add(foot);
    const bob = new THREE.Mesh(new THREE.SphereGeometry(0.25, 32, 24), ballMat); bob.castShadow = true; scene.add(bob);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1, 12), rodMat); scene.add(rod);
    const marker = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), accent); scene.add(marker);

    const launcher = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.42, 0.55), accent); launcher.position.set(-1.85, 0.62, 0); scene.add(launcher);
    const projectile = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 18), ballMat); projectile.castShadow = true; scene.add(projectile);
    const trajectoryPoints: THREE.Vector3[] = [];
    const trajectoryGeometry = new THREE.BufferGeometry();
    const trajectory = new THREE.Line(trajectoryGeometry, new THREE.LineBasicMaterial({ color: "#42d9c8", transparent: true, opacity: 0.8 }));
    scene.add(trajectory);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; controls.target.set(0, 1.5, 0); controls.maxPolarAngle = Math.PI * 0.49;
    let frame = 0;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      const s = state.current;
      if (s.experiment === "pendulum") {
        const theta = s.angle * Math.PI / 180 * Math.cos(Math.sqrt(s.gravity / s.length) * s.time);
        const bobPosition = new THREE.Vector3(Math.sin(theta) * s.length, 3.55 - Math.cos(theta) * s.length, 0);
        bob.position.copy(bobPosition);
        rod.position.copy(bobPosition).add(new THREE.Vector3(0, 3.55, 0)).multiplyScalar(0.5);
        rod.scale.y = s.length; rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), bobPosition.clone().sub(new THREE.Vector3(0, 3.55, 0)).normalize());
        marker.position.set(0, 3.55 - s.length, 0);
        bob.visible = true; rod.visible = true; launcher.visible = false; projectile.visible = false; trajectory.visible = false;
      } else {
        const a = s.launchAngle * Math.PI / 180;
        const t = Math.max(0, s.time);
        const x = 0.8 + s.speed * Math.cos(a) * t * 0.32;
        const y = 0.83 + s.speed * Math.sin(a) * t * 0.32 - 0.5 * 9.81 * (t * 0.32) ** 2;
        projectile.position.set(Math.min(x, 8), Math.max(y, 0.25), 0);
        trajectoryPoints.length = 0;
        for (let i = 0; i <= 30; i++) {
          const tt = i / 30 * Math.min(2 * s.speed * Math.sin(a) / 9.81, 2.2);
          const xx = 0.8 + s.speed * Math.cos(a) * tt * 0.32;
          const yy = 0.83 + s.speed * Math.sin(a) * tt * 0.32 - 0.5 * 9.81 * (tt * 0.32) ** 2;
          trajectoryPoints.push(new THREE.Vector3(xx, Math.max(0.2, yy), 0));
        }
        trajectoryGeometry.setFromPoints(trajectoryPoints);
        bob.visible = false; rod.visible = false; marker.visible = false; launcher.visible = true; projectile.visible = true; trajectory.visible = true;
      }
      controls.update(); renderer.render(scene, camera);
    };
    animate();
    const resize = () => {
      if (!host.current) return;
      camera.aspect = host.current.clientWidth / host.current.clientHeight;
      camera.updateProjectionMatrix(); renderer.setSize(host.current.clientWidth, host.current.clientHeight);
    };
    const observer = new ResizeObserver(resize); observer.observe(element);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); controls.dispose(); renderer.dispose(); element.removeChild(renderer.domElement); };
  }, []);

  return <div className="scene-wrap" ref={host}><div className="scene-hint">DRAG TO ORBIT · SCROLL TO ZOOM</div><div className="scene-tag"><span className="live-dot" /> 3D SIMULATION</div></div>;
}