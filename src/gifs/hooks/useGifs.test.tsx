import { act, renderHook } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { useGifs } from "./useGifs";
import * as gifsActions from "../actions/get-gifs-by-query.action";



describe('useGifs', () => {
        test('should return default values and methods', () => {
            const {result} = renderHook(() => useGifs() );

            expect(result.current.gifs).toStrictEqual([]);
            expect(result.current.previousTerms).toStrictEqual([]);

            expect(typeof result.current.handleTermClicked).toBe('function');
            expect(typeof result.current.handleSearch).toBe('function');
        });

    test('should return a list of gifs', async() => {
        const {result} = renderHook(() => useGifs());

        await act(async() => {
            await result.current.handleSearch('goku');
        });

        expect(result.current.gifs.length).toBe(10);

    });

    test('should return a list of gifs when handleTermClicked is call', async () => {
        const {result} = renderHook(() => useGifs());

        await act(async() => {
            await result.current.handleTermClicked('goku');
        });

        expect(result.current.gifs.length).toBe(10);

    });

    test('should return a list of gifs from cache', async () => {

        const {result} = renderHook(() => useGifs());

        await act(async() => {
            await result.current.handleTermClicked('goku');
        });

        expect(result.current.gifs.length).toBe(10);

        vi.spyOn(gifsActions, 'getGifsByQuery')
         .mockRejectedValue(new Error('This is my custom error'));

        expect(result.current.gifs.length).toBe(10);

    });

    test('should return no more than 8 previous term', async () => {
        const {result} = renderHook(() => useGifs());

        vi.spyOn(gifsActions, 'getGifsByQuery')
         .mockResolvedValue([]);

        await act(async () => {
            await result.current.handleSearch('goku1');
        });

        await act(async () => {
            await result.current.handleSearch('goku2');
        });
        
        await act(async () => {
            await result.current.handleSearch('goku3');
        });
        await act(async () => {
            await result.current.handleSearch('goku4');
        });
        await act(async () => {
            await result.current.handleSearch('goku5');
        });
        await act(async () => {
            await result.current.handleSearch('goku6');
        });
        await act(async () => {
            await result.current.handleSearch('goku7');
        });
        await act(async () => {
            await result.current.handleSearch('goku8');
        });
        await act(async () => {
            await result.current.handleSearch('goku9');
        });

        expect(result.current.previousTerms.length).toBe(8);
        expect(result.current.previousTerms).toStrictEqual(
            [
                'goku9', 'goku8',
                'goku7', 'goku6',
                'goku5', 'goku4',
                'goku3', 'goku2'
            ]);
        console.log(result.current.previousTerms);
    });
});