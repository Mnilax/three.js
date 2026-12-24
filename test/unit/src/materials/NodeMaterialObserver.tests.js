import NodeMaterialObserver from '../../../../src/materials/nodes/manager/NodeMaterialObserver.js';
import { RenderObjectRefreshType } from '../../../../src/constants.js';
import { Mesh } from '../../../../src/objects/Mesh.js';
import { Scene } from '../../../../src/scenes/Scene.js';

export default QUnit.module( 'Materials', () => {

	QUnit.module( 'NodeMaterialObserver', () => {

		QUnit.test( 'switching between same-sized canvas targets refreshes static objects', ( assert ) => {

			const object = new Mesh();
			object.static = true;

			const first = { width: 256, height: 256 };
			const second = { width: 256, height: 256 };
			let canvasTarget = first;
			const renderer = {
				getMRT: () => null,
				getRenderTarget: () => null,
				getOutputRenderTarget: () => null,
				getCanvasTarget: () => canvasTarget
			};
			const renderObject = {
				object, renderer,
				material: object.material,
				geometry: object.geometry,
				context: { width: 256, height: 256 },
				scene: new Scene(),
				bundle: null,
				lightsNode: { getBuiltinLights: () => [] },
				_geometries: { attributes: { disposeVersion: 0 } }
			};
			const observer = new NodeMaterialObserver( renderObject );
			const frame = { renderer, renderId: 1 };

			observer.needsRefresh( renderObject, frame );
			frame.renderId ++;
			assert.strictEqual( observer.needsRefresh( renderObject, frame ), RenderObjectRefreshType.SHARED, 'Same target' );

			canvasTarget = second;
			frame.renderId ++;
			assert.strictEqual( observer.needsRefresh( renderObject, frame ), RenderObjectRefreshType.FULL, 'Switch target' );

			canvasTarget = first;
			frame.renderId ++;
			assert.strictEqual( observer.needsRefresh( renderObject, frame ), RenderObjectRefreshType.FULL, 'Switch back' );

		} );

	} );

} );
